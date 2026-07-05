import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Adds `is-visible` to any element with the `reveal` class when it scrolls into view.
 *  Re-runs whenever the route changes so animations work on every page. */
export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    // small delay so the new page's DOM is mounted before we query it
    const timeout = setTimeout(() => {
      const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const delay = el.dataset.delay;
              if (delay) el.style.animationDelay = `${delay}ms`;
              el.classList.add("is-visible");
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      els.forEach((el) => observer.observe(el));
    }, 50);

    return () => clearTimeout(timeout);
  }, [pathname]);
}
