import { useEffect, useRef } from "react";

export function PageMotion() {
  const progress = useRef<HTMLProgressElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-header, .service-card, .generator-band, .events-photo, .event-service, .reason, .contact-copy, .quote-form",
      ),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    function configureMotion() {
      observer.disconnect();
      elements.forEach((element) => {
        element.classList.remove("motion-ready", "motion-visible");
        if (!preference.matches && element.getBoundingClientRect().top >= window.innerHeight) {
          element.classList.add("motion-ready");
          observer.observe(element);
        }
      });
    }
    let frame = 0;
    function updateProgress() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (progress.current) progress.current.value = total > 0 ? window.scrollY / total : 0;
      });
    }
    configureMotion();
    updateProgress();
    preference.addEventListener("change", configureMotion);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", configureMotion);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      elements.forEach((element) => element.classList.remove("motion-ready", "motion-visible"));
    };
  }, []);
  return (
    <progress ref={progress} className="reading-progress" max={1} value={0} aria-hidden="true" />
  );
}
