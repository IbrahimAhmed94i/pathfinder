import Link from "next/link";
import { ArrowRight, BookmarkCheck, Briefcase, Compass, Sparkles } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

const features = [
  {
    icon: Compass,
    title: "Explore career paths",
    text: "See what each STEM career really looks like, from the skills you need to where it can take you.",
  },
  {
    icon: Briefcase,
    title: "Find real opportunities",
    text: "Browse internships, scholarships, programs and jobs in one place, filtered to what fits you.",
  },
  {
    icon: Sparkles,
    title: "Get matched",
    text: "Tell us your interests and get clear, transparent recommendations based on simple rules.",
  },
  {
    icon: BookmarkCheck,
    title: "Stay organized",
    text: "Save the opportunities you like and track your applications as you go.",
  },
];

const steps = [
  { n: "01", title: "Create your profile", text: "Share your interests and your level of study." },
  { n: "02", title: "Discover your matches", text: "Get career paths and opportunities picked for you." },
  { n: "03", title: "Save and apply", text: "Keep a shortlist and track where you applied." },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(6,182,212,0.18),transparent)]" />
        <div className="mx-auto max-w-4xl px-5 pb-24 pt-20 text-center md:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900 px-4 py-1.5 text-xs font-medium text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            Built for students in STEM
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
            Find your path in{" "}
            <span className="bg-gradient-to-r from-brand-300 to-accent-400 bg-clip-text text-transparent">
              science and technology
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-300">
            Pathfinder helps you discover careers and opportunities in science,
            technology, engineering and math, and shows you the next step.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/signup" className={buttonStyles("primary", "px-7 py-3 text-base")}>
              Get started free
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/careers" className={buttonStyles("secondary", "px-7 py-3 text-base")}>
              Explore careers
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold">Everything you need to choose your next step</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-ink-700 bg-ink-900 p-6 transition hover:border-brand-500/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-800 bg-ink-900/50">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-center text-3xl font-bold">How it works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n}>
                <span className="text-sm font-bold text-brand-400">{s.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-ink-300">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">Ready to find your path?</h2>
        <p className="mt-4 text-ink-300">Create a free account and get your first recommendations in minutes.</p>
        <Link href="/signup" className={buttonStyles("primary", "mt-8 px-7 py-3 text-base")}>
          Create your account
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </>
  );
}
