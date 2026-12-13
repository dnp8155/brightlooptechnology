import { useEffect } from "react";
import lottie from "lottie-web";

/**
 * Mounts Lottie animations on any element with a `data-lottie="<path>"` attribute.
 * Optional `data-lottie-hover="true"` plays the animation on hover instead of auto-looping.
 */
export default function LottieIconEnhancer() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-lottie]"));
    if (nodes.length === 0) return;

    const cleanups = [];

    for (const container of nodes) {
      if (container.dataset.lottieMounted) continue;
      const path = container.getAttribute("data-lottie");
      if (!path) continue;

      container.dataset.lottieMounted = "true";
      const hoverOnly = container.getAttribute("data-lottie-hover") === "true";

      const anim = lottie.loadAnimation({
        container,
        renderer: "svg",
        loop: !hoverOnly,
        autoplay: !hoverOnly,
        path,
      });

      if (hoverOnly) {
        const onEnter = () => anim.goToAndPlay(0, true);
        const onLeave = () => anim.pause();
        container.addEventListener("mouseenter", onEnter);
        container.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          container.removeEventListener("mouseenter", onEnter);
          container.removeEventListener("mouseleave", onLeave);
        });
      }

      cleanups.push(() => {
        anim.destroy();
        delete container.dataset.lottieMounted;
      });
    }

    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, []);

  return null;
}
