import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

export default function TimelineItem({ part, index, total }) {
  const first = index === 0;
  const last = index === total - 1;
  const delay = { animationDelay: `${index * 0.18}s` };
  return (
    <li className="relative">
      <Link
        to={part.path}
        className="group relative block min-h-[44px] pl-12 pb-1 lg:pl-0 lg:pt-12 lg:px-2 outline-offset-4"
        aria-label={`Part ${part.n}: ${part.title}, ${part.dates}`}
      >
        {/* connecting line: vertical on mobile */}
        <span
          aria-hidden
          style={delay}
          className={`tl-seg-y absolute left-[17px] w-px bg-gold/60 transition-colors duration-200 group-hover:bg-primary group-focus-visible:bg-primary lg:hidden ${
            first ? "top-6" : "top-0"
          } ${last ? "h-6" : "bottom-0"}`}
        />
        {/* connecting line: horizontal on desktop */}
        <span
          aria-hidden
          style={delay}
          className={`tl-seg-x absolute top-[17px] hidden h-px bg-gold/70 transition-colors duration-200 group-hover:bg-primary group-focus-visible:bg-primary lg:block ${
            first ? "left-1/2 right-0" : last ? "left-0 right-1/2" : "left-0 right-0"
          }`}
        />
        <span
          aria-hidden
          style={delay}
          className="tl-pop absolute left-0 top-0 z-10 flex size-9 items-center justify-center rounded-full border-2 border-gold bg-background font-ui text-sm font-semibold text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:bg-primary group-focus-visible:text-primary-foreground lg:left-[calc(50%-18px)]"
        >
          {part.n}
        </span>

        <article
          style={delay}
          className="tl-pop rounded-xl border border-border bg-card/80 p-3 shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg group-focus-visible:-translate-y-1 lg:p-3.5"
        >
          <div className="mb-3 aspect-[16/9] overflow-hidden rounded-md ring-1 ring-foreground/10 lg:aspect-[16/8]">
            <Image
              src={part.thumb}
              alt={part.thumbAlt}
              loading="lazy"
              className="size-full object-cover object-top [filter:sepia(0.7)_saturate(0.6)_brightness(0.97)] transition duration-200 group-hover:[filter:none] group-focus-visible:[filter:none]"
            />
          </div>
          <p className="label-caps text-primary">
            Part {part.n} · {part.dates}
          </p>
          <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-foreground lg:text-[1.05rem] xl:text-lg">
            {part.title}
          </h2>
          <p className="mt-1.5 font-body text-[0.9rem] leading-snug text-muted-foreground lg:text-[0.82rem] xl:text-[0.9rem]">
            {part.desc}
          </p>
          <p className="mt-2 font-ui text-sm font-semibold text-primary">
            Explore <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </p>
        </article>
      </Link>
    </li>
  );
}