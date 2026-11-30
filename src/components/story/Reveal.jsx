import { useEffect, useRef, useState } from "react";

// Fades content up ~20px over 0.6s the first time it scrolls into view.
// Content is fully visible on the server, without JavaScript, and for reduced-motion visitors.
export default function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [state, setState] = useState("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("hidden");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    const failsafe = setTimeout(() => setState("shown"), 6000);
    return () => {
      io.disconnect();
      clearTimeout(failsafe);
    };
  }, []);

  const motion =
    state === "static"
      ? ""
      : state === "hidden"
        ? "translate-y-5 opacity-0 transition-all duration-[600ms] ease-out"
        : "translate-y-0 opacity-100 transition-all duration-[600ms] ease-out";

  return (
    <div ref={ref} className={`${motion} ${className}`}>
      {children}
    </div>
  );
}