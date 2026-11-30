import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { getPart } from "@/lib/parts";
import LightboxProvider from "@/components/story/LightboxProvider";
import StoryHeader from "@/components/story/StoryHeader";
import PartHero from "@/components/story/PartHero";
import Panel from "@/components/story/Panel";
import PartClosing from "@/components/story/PartClosing";
import CreditsLedger from "@/components/story/CreditsLedger";
import PartTransition from "@/components/story/PartTransition";
import SiteFooter from "@/components/SiteFooter";

export default function PartPage({ n, panels }) {
  const part = getPart(n);
  const navigate = useNavigate();
  const total = panels.length;
  const [current, setCurrent] = useState(-1);
  const nextPath = n < 5 ? `/part-${n + 1}` : "/";

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, []);

  const go = useCallback(
    (i) => {
      if (i < 0) scrollToId("part-opening");
      else if (i >= total) navigate({ to: nextPath });
      else scrollToId(`panel-${i}`);
    },
    [total, navigate, nextPath, scrollToId],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [n]);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      let idx = -1;
      for (let i = 0; i < total; i++) {
        const el = document.getElementById(`panel-${i}`);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) idx = i;
      }
      setCurrent(idx);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.querySelector("[data-lightbox]")) return;
      const t = e.target;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? current + 1 : current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go]);

  return (
    <LightboxProvider>
      <StoryHeader n={n} />
      <main>
        <PartHero part={part} />
        {panels.map((panel, i) => (
          <Panel
            key={panel.id}
            panel={panel}
            index={i}
            total={total}
            onPrev={() => go(i - 1)}
            onNext={() => go(i + 1)}
            nextLabel={n < 5 ? `Next: continue to Part ${n + 1}` : "Next: return to the timeline"}
          />
        ))}
        <PartClosing line={part.closing} />
        <CreditsLedger panels={panels} />
        <PartTransition part={part} />
      </main>
      {current >= 0 && (
        <div className="pointer-events-none fixed bottom-4 left-4 z-40 rounded-full border border-border bg-card/95 px-4 py-2 font-ui text-xs font-semibold text-foreground shadow-md">
          {current + 1} of {total} events
        </div>
      )}
      <SiteFooter />
    </LightboxProvider>
  );
}