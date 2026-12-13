/**
 * The live demos run on free hosting, which puts an app to sleep when nobody
 * has opened it for a while; the first request after that takes 10–20 seconds.
 * Wake them in the background while the visitor is still reading, so the
 * "Live demo" buttons open quickly. Runs once per browser session.
 */
const DEMO_URLS = [
  "https://yossef-medicare-api.runasp.net/health",
  "https://yossef-medicare.runasp.net/",
  "https://yossef-studentplatform.runasp.net/",
  "https://yossef-inventory.runasp.net/",
];

const SESSION_KEY = "demos-warmed";

function warmUp() {
  for (const url of DEMO_URLS) {
    // "no-cors" lets the request reach the server; we never read the reply.
    fetch(url, { mode: "no-cors", cache: "no-store", credentials: "omit" }).catch(() => {});
  }
}

export function initDemoWarmup() {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage blocked: still warm up, just without the once-per-session guard.
  }
  if (navigator.connection && navigator.connection.saveData) return;

  // Wait until the page itself has finished loading, then use idle time.
  const start = () => {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(warmUp, { timeout: 3000 });
    } else {
      setTimeout(warmUp, 1500);
    }
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
