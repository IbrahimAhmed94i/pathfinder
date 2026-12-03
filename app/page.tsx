import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20 text-center">
      <h1 className="text-4xl font-bold sm:text-5xl">
        Discover your STEM career path
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-ink-300">
        Tell us your interests and skills. Pathfinder shows you the careers and
        opportunities that fit you best, and helps you track your applications.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/signup" className={buttonStyles("primary")}>
          Get started
        </Link>
        <Link href="/careers" className={buttonStyles("ghost")}>
          Explore careers
        </Link>
      </div>

      <div className="mt-16 grid gap-4 text-left sm:grid-cols-3">
        <div className="rounded-xl border border-ink-700 bg-ink-900 p-5">
          <h2 className="font-semibold">1. Build your profile</h2>
          <p className="mt-2 text-sm text-ink-300">
            Choose your level, interests and skills.
          </p>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900 p-5">
          <h2 className="font-semibold">2. Get matched</h2>
          <p className="mt-2 text-sm text-ink-300">
            Clear rules rank the careers and opportunities that fit you.
          </p>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900 p-5">
          <h2 className="font-semibold">3. Save and track</h2>
          <p className="mt-2 text-sm text-ink-300">
            Save opportunities and track your applications.
          </p>
        </div>
      </div>
    </div>
  );
}
