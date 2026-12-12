import { prefersReducedMotion, select, selectAll } from "./utils.js";

/** Fade the hero photo in shortly after load. */
export function initPhotoReveal() {
  const photo = select(".reveal-photo");
  if (!photo) return;

  if (prefersReducedMotion()) {
    photo.classList.add("in");
    return;
  }

  window.setTimeout(() => photo.classList.add("in"), 200);
}

/** Reveal sections on scroll and stagger their grid/list children. */
export function initScrollReveal() {
  const elements = selectAll(".reveal");
  if (!elements.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        observer.unobserve(element);
        const children = Array.from(element.children);

        if (children.length > 1) {
          element.classList.add("staggered");
          children.forEach((child, index) => {
            child.classList.add("stagger-item");
            child.style.setProperty(
              "--reveal-delay",
              `${Math.min(index * 70, 420)}ms`,
            );
          });
          // Commit the start state before animating.
          void element.offsetWidth;
          children.forEach((child) => child.classList.add("in"));
        } else {
          element.classList.add("in");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );

  elements.forEach((element) => observer.observe(element));
}
