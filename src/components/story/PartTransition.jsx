import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PARTS } from "@/lib/parts";
import Reveal from "@/components/story/Reveal";

const pill =
  "inline-flex min-h-[52px] items-center justify-center rounded-full bg-primary px-8 font-ui text-base font-semibold text-primary-foreground shadow-lg transition hover:-translate-y-0.5";

export default function PartTransition({ part }) {
  const next = PARTS.find((p) => p.n === part.n + 1);
  return (
    <section aria-label="Continue" className="bg-secondary px-5 py-20 text-center">
      <Reveal className="mx-auto max-w-3xl">
        {next ? (
          <Link
            to={next.path}
            className="group flex items-center gap-5 rounded-2xl border border-gold bg-card p-4 text-left shadow-lg transition hover:-translate-y-1"
          >
            <div className="hidden aspect-[4/3] w-36 shrink-0 overflow-hidden rounded-md sm:block">
              <Image
                src={next.thumb}
                alt={next.thumbAlt}
                loading="lazy"
                className="size-full object-cover object-top [filter:sepia(0.7)_saturate(0.6)] transition group-hover:[filter:none]"
              />
            </div>
            <span>
              <span className="label-caps block text-primary">
                Part {next.n} · {next.dates}
              </span>
              <span className="mt-1 block font-heading text-xl font-bold leading-snug text-primary md:text-2xl">
                {part.next}
              </span>
            </span>
          </Link>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/" className={pill}>
              Return to the Timeline →
            </Link>
            <Link to="/about" className={pill}>
              About This Exhibit →
            </Link>
          </div>
        )}
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 font-ui text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to Timeline
        </Link>
      </Reveal>
    </section>
  );
}