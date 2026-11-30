import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PARTS } from "@/lib/parts";

// Sticky top bar: Back to Timeline, five connected part dots, reading-progress bar.
export default function StoryHeader({ n = 0 }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[60px] border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto grid h-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-5">
        <Link to="/" className="inline-flex min-h-[44px] items-center gap-1.5 font-ui text-sm font-semibold text-primary">
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">Back to Timeline</span>
          <span className="sm:hidden">Timeline</span>
        </Link>
        <ol aria-label="Parts of the exhibit" className="flex items-center">
          {PARTS.map((pt, i) => (
            <li key={pt.n} className="flex items-center">
              {i > 0 && <span aria-hidden className="h-px w-1 bg-gold sm:w-5" />}
              <Link
                to={pt.path}
                aria-current={pt.n === n ? "page" : undefined}
                aria-label={`Part ${pt.n}: ${pt.title}`}
                className="group relative flex size-11 items-center justify-center"
              >
                <span
                  className={`flex size-8 items-center justify-center rounded-full border font-ui text-sm font-semibold ${
                    pt.n === n ? "border-gold bg-gold text-foreground" : "border-foreground bg-background text-foreground"
                  }`}
                >
                  {pt.n}
                </span>
                <span className="pointer-events-none absolute top-full z-10 mt-1 hidden whitespace-nowrap rounded bg-foreground px-2 py-1 font-ui text-xs text-primary-foreground group-hover:block group-focus-visible:block">
                  {pt.title}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <Link to="/" className="hidden justify-self-end font-heading text-base font-bold text-foreground lg:block">
          Breaking Barriers
        </Link>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-border/50">
        <div className="h-full origin-left bg-primary" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
}