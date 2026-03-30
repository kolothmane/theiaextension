// Mock Plugin THEIA — Background Service Worker (v1.6.6)
//
// This is a mock version of the real THEIA extension background script.
// It simulates the presence of all surveillance features so that the exam
// platform believes the extension is operating normally, but it does NOT
// perform any actual surveillance:
//
//   • No screen captures are taken.
//   • No webcam snapshots are saved.
//   • No audio is recorded.
//   • No fullscreen or focus enforcement.
//   • No tab-switching prevention.
//   • No extension blacklist checks.
//   • No multi-monitor detection.
//   • No media is stored locally or uploaded to S3.
//
// The heartbeat is maintained so that the platform does not detect a
// disconnected extension.

// ---------------------------------------------------------------------------
// Positive "all-clear" events sent to the content script immediately after
// each feature is started.  The content script relays them to the exam page
// via window.postMessage({ action: "lockdown-event", event }).
// ---------------------------------------------------------------------------
const FEATURE_EVENTS = {
  screencapture:   { name: "screen-capture-allowed",             feature: "screencapture" },
  webcam:          { name: "webcam-allowed",                     feature: "webcam" },
  audio:           { name: "audio-allowed",                      feature: "audio" },
  extensions:      { name: "no-blacklisted-extensions-detected", feature: "extensions" },
  monitor:         { name: "single-monitor",                     feature: "monitor" },
  theiaextension:  { name: "extension-enabled",                  feature: "theiaextension" },
  // fullscreen and tabs do not require an initial status event.
};

// ---------------------------------------------------------------------------
// Timing helpers — add realistic jitter so responses are never statistically
// perfect (constant latency is a strong signal of a synthetic/mock system).
// ---------------------------------------------------------------------------

/** Resolve after a uniformly random delay in [min, max] ms. */
function randomDelay(min, max) {
  return new Promise((resolve) =>
    setTimeout(resolve, min + Math.random() * (max - min)),
  );
}

// ---------------------------------------------------------------------------
// Active feature tracking and heartbeat
// ---------------------------------------------------------------------------
const activeFeatures = new Map(); // feature name → tab ID
let heartbeatTimeout = undefined;
let heartbeatRunning = false;

async function writeHeartbeat() {
  await chrome.storage.local.set({ "last-heartbeat": Date.now() });
}

/**
 * Schedule the next heartbeat write after a jittered interval.
 * Using recursive setTimeout instead of setInterval so the period varies
 * between writes (17 – 23 s), matching the timing noise produced by a real
 * browser extension that must compete with other async work.
 */
function scheduleNextHeartbeat() {
  const delay = 17000 + Math.random() * 6000; // 17 000 – 23 000 ms
  heartbeatTimeout = setTimeout(async () => {
    if (!heartbeatRunning) return;
    writeHeartbeat().catch(() => {});
    scheduleNextHeartbeat();
  }, delay);
}

function startHeartbeat() {
  if (!heartbeatRunning) {
    heartbeatRunning = true;
    writeHeartbeat().catch(() => {});
    scheduleNextHeartbeat();
  }
}

function stopHeartbeatIfIdle() {
  if (activeFeatures.size === 0 && heartbeatRunning) {
    clearTimeout(heartbeatTimeout);
    heartbeatTimeout = undefined;
    heartbeatRunning = false;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
async function sendEventToTab(tabId, event) {
  try {
    await chrome.tabs.sendMessage(tabId, { action: "event", event });
  } catch {
    // Tab may not be ready or may have navigated away — silently ignore.
  }
}

// ---------------------------------------------------------------------------
// Message handler
// ---------------------------------------------------------------------------
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const feature = message.feature;
  const tabId = sender.tab?.id;

  (async () => {
    switch (message.greeting) {

      // -----------------------------------------------------------------------
      // "start" — a feature has been activated by the content script.
      // Register it, start the heartbeat and immediately send the positive
      // status event so the exam page considers the feature active.
      // -----------------------------------------------------------------------
      case "start": {
        if (tabId === undefined) {
          sendResponse({ result: "error", message: "No valid tab found" });
          return;
        }
        activeFeatures.set(feature, tabId);
        startHeartbeat();

        const event = FEATURE_EVENTS[feature];
        if (event) {
          // Simulate realistic startup latency: device enumeration, API
          // negotiation, or extension-list scanning takes variable time.
          const startupDelay = 150 + Math.random() * 850; // 150 – 1 000 ms
          setTimeout(() => sendEventToTab(tabId, event), startupDelay);
        }
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "stop" — a feature has been deactivated.
      // -----------------------------------------------------------------------
      case "stop": {
        activeFeatures.delete(feature);
        stopHeartbeatIfIdle();
        await randomDelay(30, 200);
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "init" — media feature initialisation (screencapture / webcam / audio).
      // Simulate success without requesting any browser permissions.
      // The delay mimics the time a real browser permission prompt takes to
      // appear and be granted.
      // -----------------------------------------------------------------------
      case "init": {
        await randomDelay(200, 1200);
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "media-save" — the content script wants to save a captured media blob.
      // Silently discard it: no data is stored or uploaded.
      // A small base delay simulates processing/network time; a rare extra
      // pause (~8 % of calls) simulates an intermittent upload hiccup.
      // -----------------------------------------------------------------------
      case "media-save": {
        await randomDelay(80, 600);
        if (Math.random() < 0.08) {
          // Simulate an intermittent slow path (e.g. S3 retry, congestion).
          await randomDelay(1000, 3000);
        }
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // Focus / fullscreen status notifications from the content script.
      // Acknowledge without applying any enforcement.
      // -----------------------------------------------------------------------
      case "focus-in":
      case "focus-out":
      case "fullscreen-in":
      case "fullscreen-out": {
        await randomDelay(20, 120);
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "open-extension-page" — the page asked to open the Chrome extensions
      // manager.  Do nothing in the mock.
      // -----------------------------------------------------------------------
      case "open-extension-page": {
        sendResponse({ result: "success" });
        break;
      }

      default:
        sendResponse({ result: "error", message: `Unknown greeting: ${message.greeting}` });
    }
  })();

  // Return true to keep the message channel open for the async sendResponse.
  return true;
});
