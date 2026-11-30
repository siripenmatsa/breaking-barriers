import Reveal from "@/components/story/Reveal";

export default function PartClosing({ line }) {
  return (
    <section aria-label="Closing" className="flex min-h-[60vh] items-center justify-center px-5 py-20">
      <Reveal className="mx-auto max-w-4xl text-center">
        <div className="mx-auto mb-8 h-px w-24 bg-gold" />
        <p className="font-display text-4xl font-semibold italic leading-tight text-primary md:text-6xl">{line}</p>
        <div className="mx-auto mt-8 h-px w-24 bg-gold" />
      </Reveal>
    </section>
  );
}