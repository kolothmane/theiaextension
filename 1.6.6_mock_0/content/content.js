// Mock Plugin THEIA — Content Script (v1.6.6)
//
// This is a mock version of the real THEIA extension content script.
// It participates fully in the communication protocol between the exam page
// and the background service worker so that the platform considers all
// surveillance features active, but it does NOT perform any actual
// surveillance:
//
//   • navigator.mediaDevices.getDisplayMedia is never called.
//   • navigator.mediaDevices.getUserMedia is never called.
//   • No screen, webcam or audio data is captured or forwarded.
//   • Focus and fullscreen events are relayed without any enforcement.
//   • The authorisation check reports success for every media feature.

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// All features known by the platform.
const FEATURES = [
  "fullscreen",
  "screencapture",
  "focus",
  "theiaextension",
  "webcam",
  "audio",
  "extensions",
  "monitor",
  "tabs",
];

// Features that have a background-side component (need a "start" / "stop"
// greeting to be sent to the background service worker).
const BACKGROUND_FEATURES = new Set([
  "fullscreen",
  "screencapture",
  "focus",
  "webcam",
  "audio",
  "extensions",
  "monitor",
  "tabs",
]);

// Features for which the platform requests an authorisation check.
// In the mock these instantly report success without requesting any permission.
const AUTHORISATION_FEATURES = ["screencapture", "webcam", "audio"];

// Positive events sent directly to the page for authorisation checks.
const AUTHORISATION_EVENTS = {
  screencapture: { name: "screen-capture-allowed", feature: "screencapture" },
  webcam:        { name: "webcam-allowed",          feature: "webcam" },
  audio:         { name: "audio-allowed",           feature: "audio" },
};

// ---------------------------------------------------------------------------
// Session context
// ---------------------------------------------------------------------------
let sessionContext = {};

// ---------------------------------------------------------------------------
// Timing helpers
// ---------------------------------------------------------------------------

/** Resolve after a uniformly random delay in [min, max] ms. */
function randomDelay(min, max) {
  return new Promise((resolve) =>
    setTimeout(resolve, min + Math.random() * (max - min)),
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Relay an event object to the exam page. */
function relayEventToPage(event) {
  window.postMessage({ action: "lockdown-event", event }, window.location.origin);
}

/**
 * Send a greeting to the background service worker and wait for the response.
 * Mirrors the real extension's handleFeature() method.
 */
function sendToBackground(greeting, feature) {
  return new Promise((resolve) => {
    chrome.runtime.sendMessage(
      { greeting, feature, sessionContext },
      (response) => resolve(response),
    );
  });
}

/** Start a single feature (background side only). */
async function startFeature(feature) {
  if (BACKGROUND_FEATURES.has(feature)) {
    await sendToBackground("start", feature);
  }
}

/** Stop a single feature (background side only). */
async function stopFeature(feature) {
  if (BACKGROUND_FEATURES.has(feature)) {
    await sendToBackground("stop", feature);
  }
}

/** Start all features (or a specific subset). */
async function startFeaturesList(features) {
  await Promise.all(features.map(startFeature));
}

/** Stop all features. */
async function stopAllFeatures() {
  await Promise.all(FEATURES.map(stopFeature));
}

// ---------------------------------------------------------------------------
// Authorisation checks
// ---------------------------------------------------------------------------

/**
 * Simulate authorisation checks for media features.
 * The real extension would call getDisplayMedia / getUserMedia here.
 * The mock emits the positive "allowed" event after a realistic delay
 * (mimicking the time for a browser permission prompt to appear and for
 * the user to grant access), then acknowledges the "init" greeting.
 */
async function checkAuthorisations() {
  for (const feature of AUTHORISATION_FEATURES) {
    // Each feature simulates an independent permission negotiation.
    await randomDelay(300, 1500);
    relayEventToPage(AUTHORISATION_EVENTS[feature]);
    await sendToBackground("init", feature);
  }
}

// ---------------------------------------------------------------------------
// Unload handler
// ---------------------------------------------------------------------------
function handleUnload() {
  stopAllFeatures().catch(() => {});
}

// ---------------------------------------------------------------------------
// Page message handler  (exam page → content script via window.postMessage)
// ---------------------------------------------------------------------------
async function handlePageMessage(event) {
  if (event.origin !== window.location.origin) return;

  const action = event.data?.action;
  if (!action) return;

  // Extract session context when provided by the page.
  if (event.data?.sessionContext) {
    sessionContext = event.data.sessionContext;
  }

  try {
    switch (action) {

      // --------------------------------------------------------------------
      // The exam page requests that the extension starts monitoring.
      // "features" is an optional array limiting which features to activate;
      // when absent all features are started.
      // --------------------------------------------------------------------
      case "lockdown-extension-start": {
        const features = event.data?.features;
        if (Array.isArray(features) && features.length > 0) {
          await startFeaturesList(features);
        } else {
          await startFeaturesList(FEATURES);
        }
        window.addEventListener("unload", handleUnload);
        break;
      }

      // --------------------------------------------------------------------
      // The exam page requests a clean shutdown.
      // --------------------------------------------------------------------
      case "lockdown-extension-stop": {
        window.removeEventListener("unload", handleUnload);
        window.removeEventListener("message", handlePageMessage);
        await stopAllFeatures().catch(() => {});
        window.postMessage(
          { action: "lockdown-extension-stopped" },
          window.location.origin,
        );
        break;
      }

      // --------------------------------------------------------------------
      // The exam page requests authorisation checks (screencapture / webcam /
      // audio).  Simulate immediate success.
      // --------------------------------------------------------------------
      case "lockdown-extension-check-authorisations": {
        await checkAuthorisations();
        break;
      }

      // --------------------------------------------------------------------
      // The exam page asks to open the Chrome extensions manager page for a
      // specific extension.  Forward to background (which ignores it in the
      // mock).
      // --------------------------------------------------------------------
      case "open-extension-page": {
        chrome.runtime.sendMessage({
          greeting: "open-extension-page",
          id: event.data?.id,
        }).catch(() => {});
        break;
      }

      default:
        break;
    }
  } catch {
    // Silently ignore unexpected errors to avoid crashing the content script.
  }
}

// ---------------------------------------------------------------------------
// Background message handler  (background → content script)
// ---------------------------------------------------------------------------
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {
    // Relay a feature-status event to the exam page.
    case "event": {
      if (message.event) {
        relayEventToPage(message.event);
      }
      sendResponse({});
      break;
    }

    // Log forwarding from the background (loglevel-plugin-prefix format).
    case "BACKGROUND": {
      sendResponse({});
      break;
    }

    default:
      sendResponse({});
  }
  return true;
});

// ---------------------------------------------------------------------------
// Theiaextension alive check
// Every 2 seconds the content script confirms that the extension runtime is
// still active.  If chrome.runtime.id becomes undefined the extension has
// been disabled and we notify the page.
// ---------------------------------------------------------------------------
setInterval(() => {
  if (!chrome.runtime?.id) {
    relayEventToPage({ name: "extension-disabled", feature: "theiaextension" });
  }
}, 2000);

// ---------------------------------------------------------------------------
// Bootstrap — register the page message listener.
// ---------------------------------------------------------------------------
window.addEventListener("message", handlePageMessage);
