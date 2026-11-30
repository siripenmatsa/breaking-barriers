import { createFileRoute } from "@tanstack/react-router";
import Timeline from "@/components/timeline/Timeline";
import SiteFooter from "@/components/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Breaking Barriers" },
      {
        name: "description",
        content:
          "From exclusion to opportunity, explore how women changed Georgia Tech and found their place in its history.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-5 pb-4 pt-6 text-center lg:pt-7">
        <h1 className="mx-auto max-w-5xl font-heading text-[1.9rem] font-bold leading-[1.1] tracking-[-0.02em] text-primary sm:text-4xl xl:text-[2.9rem]">
          Breaking Barriers: The Changing Roles of Women at Tech
        </h1>
        <p className="mx-auto mt-3 max-w-2xl font-display text-lg italic leading-snug text-foreground sm:text-xl xl:text-[1.4rem]">
          “From exclusion to opportunity, explore how women changed Georgia Tech and found their place in its history.”
        </p>
      </header>
      <main className="flex-1 pt-3">
        <Timeline />
        <p className="mt-5 px-5 text-center font-ui text-[0.82rem] text-muted-foreground">
          Choose a part of the timeline to step into that chapter of the story.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}