import Link from "next/link";
import { Compass } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-ink-500 md:flex-row">
        <div className="flex items-center gap-2 text-ink-300">
          <Compass className="h-5 w-5 text-brand-400" />
          <span className="font-semibold">Pathfinder</span>
        </div>
        <div className="flex gap-6">
          <Link href="/careers" className="hover:text-ink-100">
            Careers
          </Link>
          <Link href="/opportunities" className="hover:text-ink-100">
            Opportunities
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Pathfinder. All rights reserved.</p>
      </div>
    </footer>
  );
}
