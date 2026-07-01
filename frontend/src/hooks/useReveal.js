import { useEffect, useRef } from "react";

/**
 * Reveal-on-scroll helper.
 * - Elements with `.reveal` that are already in the viewport on mount are
 *   revealed immediately (no flicker on first paint).
 * - Elements below the fold reveal when they enter the viewport.
 * - Falls back to revealing all if IntersectionObserver is unavailable.
 */
export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const nodes = root.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("in"));
      return;
    }

    // Reveal anything already visible (or above the current viewport) immediately.
    const vh = window.innerHeight || 800;
    nodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.top < vh * 0.9) {
        n.classList.add("in");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    nodes.forEach((n) => {
      if (!n.classList.contains("in")) io.observe(n);
    });

    // Safety net: force reveal after 1.5s in case observer never fires
    const t = setTimeout(() => {
      nodes.forEach((n) => n.classList.add("in"));
    }, 1500);

    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return ref;
}
