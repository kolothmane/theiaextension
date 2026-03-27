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
// Active feature tracking and heartbeat
// ---------------------------------------------------------------------------
const activeFeatures = new Map(); // feature name → tab ID
let heartbeatInterval = undefined;
let heartbeatRunning = false;

async function writeHeartbeat() {
  await chrome.storage.local.set({ "last-heartbeat": Date.now() });
}

function startHeartbeat() {
  if (!heartbeatRunning) {
    heartbeatRunning = true;
    writeHeartbeat().catch(() => {});
    heartbeatInterval = setInterval(() => {
      writeHeartbeat().catch(() => {});
    }, 20000);
  }
}

function stopHeartbeatIfIdle() {
  if (activeFeatures.size === 0 && heartbeatRunning) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = undefined;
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
          // Small delay to ensure the content script listener is ready.
          setTimeout(() => sendEventToTab(tabId, event), 100);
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
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "init" — media feature initialisation (screencapture / webcam / audio).
      // Simulate success without requesting any browser permissions.
      // -----------------------------------------------------------------------
      case "init": {
        sendResponse({ result: "success" });
        break;
      }

      // -----------------------------------------------------------------------
      // "media-save" — the content script wants to save a captured media blob.
      // Silently discard it: no data is stored or uploaded.
      // -----------------------------------------------------------------------
      case "media-save": {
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
