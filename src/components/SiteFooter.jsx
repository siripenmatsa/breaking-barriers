import { Link } from "@tanstack/react-router";
import { CREATORS } from "@/lib/parts";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border/70 px-5 py-4 text-center">
      <nav className="flex justify-center gap-6 font-ui text-sm font-medium">
        <Link to="/about" className="inline-flex min-h-[44px] items-center text-primary underline-offset-4 hover:underline">
          About This Exhibit
        </Link>
        <Link to="/sources" className="inline-flex min-h-[44px] items-center text-primary underline-offset-4 hover:underline">
          Sources
        </Link>
      </nav>
      <p className="font-ui text-xs text-muted-foreground">Created by {CREATORS.join(", ")}</p>
    </footer>
  );
}