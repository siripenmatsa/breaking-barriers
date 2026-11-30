import { createFileRoute, Link } from "@tanstack/react-router";
import StoryHeader from "@/components/story/StoryHeader";
import SiteFooter from "@/components/SiteFooter";
import { CREATORS } from "@/lib/parts";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About This Exhibit · Breaking Barriers" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <StoryHeader />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-16 md:py-24">
        <p className="label-caps text-primary">Breaking Barriers</p>
        <h1 className="mt-2 font-heading text-4xl font-bold leading-tight text-primary md:text-5xl">About This Exhibit</h1>
        <div className="my-6 h-px w-20 bg-gold" />
        <p className="story-text mb-5">
          Breaking Barriers: The Changing Roles of Women at Tech explores the changing roles of women at the Georgia
          Institute of Technology through historical archives and secondary research.
        </p>
        <p className="story-text mb-5">
          The primary sources come from the Georgia Tech Archives and Special Collections (Georgia Tech Library). The
          exhibit was created for ENG 1102 at the Georgia Institute of Technology.
        </p>
        <h2 className="label-caps mb-3 mt-10 text-primary">Created by</h2>
        <ul className="story-text mb-10 space-y-1">
          {CREATORS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <Link
          to="/"
          className="inline-flex min-h-[48px] items-center rounded-full bg-primary px-7 font-ui text-sm font-semibold text-primary-foreground"
        >
          ← Back to the Timeline
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}