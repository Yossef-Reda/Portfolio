import { initTheme } from "./theme.js";
import { initNavigation } from "./navigation.js";
import { initPhotoReveal, initScrollReveal } from "./animations.js";
import { initTypewriter } from "./typewriter.js";
import { initCursorGlow } from "./effects.js";
import { initContactForm } from "./contact.js";
import { initDemoWarmup } from "./warmup.js";

/** Boot every feature. Each module is self-contained and no-ops if its DOM is missing. */
function bootstrap() {
  initTheme();
  initNavigation();
  initPhotoReveal();
  initScrollReveal();
  initTypewriter();
  initCursorGlow();
  initContactForm();
  initDemoWarmup();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
