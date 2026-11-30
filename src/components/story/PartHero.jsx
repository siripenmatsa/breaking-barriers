import { Image } from "@/components/ui/image";

export default function PartHero({ part }) {
  return (
    <section id="part-opening" className="relative flex h-[82vh] min-h-[480px] items-end overflow-hidden bg-foreground">
      <Image
        src={part.hero}
        alt={part.heroAlt}
        loading="eager"
        className="absolute inset-0 size-full object-cover object-center opacity-80"
      />
      <div aria-hidden className="absolute inset-0 bg-foreground/65" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 text-primary-foreground md:pb-20">
        <p className="label-caps">
          Breaking Barriers · Part {part.n}
        </p>
        <h1 className="mt-3 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-[-0.02em] md:text-6xl lg:text-7xl">
          {part.title}
        </h1>
        <p className="mt-4 font-display text-2xl italic md:text-3xl">{part.dates}</p>
        <a
          href="#panel-0"
          onClick={(e) => {
            // Static version: page addresses use the # part of the URL, so scroll by hand.
            e.preventDefault();
            document.getElementById("panel-0")?.scrollIntoView({ block: "start" });
          }}
          className="mt-8 inline-flex min-h-[48px] items-center rounded-full border border-primary-foreground/70 px-6 font-ui text-sm font-semibold hover:bg-primary-foreground hover:text-foreground"
        >
          Scroll to begin ↓
        </a>
      </div>
    </section>
  );
}