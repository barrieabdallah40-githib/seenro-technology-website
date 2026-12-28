"use client";

import { useEffect } from "react";

export default function SeenroMotion() {
  useEffect(() => {
    const root = document.querySelector(".seenro-home");
    if (!root) return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>("[data-seenro-reveal]")
    );

    root.classList.add("seenro-motion-ready");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return null;
}
