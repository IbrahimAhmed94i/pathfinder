import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

const contour = {
  backgroundImage:
    "repeating-radial-gradient(circle at 85% 15%, transparent 0 30px, rgba(255,255,255,0.05) 30px 31px)",
};

const steps = [
  {
    title: "Build your profile",
    text: "Pick your level, your interests and your skills. It takes two minutes.",
  },
  {
    title: "Get matched",
    text: "Every interest carries a weight toward a career. Careers and opportunities are ranked by the total.",
  },
  {
    title: "Save and track",
    text: "Save what fits, then move each one from saved to applied to offer, with your own notes.",
  },
];

function MatchDemo() {
  return (
    <div className="rounded-2xl border border-ink-700 bg-ink-900/80 p-6 shadow-2xl backdrop-blur">
      <p className="text-sm text-ink-300">A student picks two interests</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-sm text-brand-300">
          Data science
        </span>
        <span className="rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-sm text-brand-300">
          Robotics
        </span>
      </div>

      <p className="mt-6 text-sm text-ink-300">The rules add up the weights</p>
      <div className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between rounded-lg bg-ink-950 px-3 py-2">
          <span>Data science → Data Scientist</span>
          <span className="font-semibold text-brand-300">+10</span>
        </div>
        <div className="flex justify-between rounded-lg bg-ink-950 px-3 py-2">
          <span>Robotics → Robotics Engineer</span>
          <span className="font-semibold text-brand-300">+10</span>
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-300">And the best fits rise to the top</p>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between rounded-xl border border-brand-500/40 bg-brand-500/10 px-4 py-3">
          <span className="font-semibold">Data Scientist</span>
          <span className="text-xs text-brand-300">Matches you</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-brand-500/40 bg-brand-500/10 px-4 py-3">
          <span className="font-semibold">Robotics Engineer</span>
          <span className="text-xs text-brand-300">Matches you</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-ink-700 px-4 py-3 text-ink-500">
          <span>Civil Engineer</span>
          <span className="text-xs">0</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section style={contour} className="border-b border-ink-800">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
              Your interests already point somewhere. Find where.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-300">
              Pathfinder matches STEM students with careers, internships,
              scholarships and competitions, using clear rules you can read and
              explain. No black box.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className={buttonStyles("primary")}>
                Create your profile
              </Link>
              <Link href="/careers" className={buttonStyles("ghost")}>
                Browse careers
              </Link>
            </div>
            <p className="mt-10 text-sm text-ink-500">
              Designed and built by{" "}
              <span className="font-semibold text-ink-100">
                Ibrahim Ahmed Ibrahim Eissa
              </span>
            </p>
          </div>
          <MatchDemo />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight">
          From interest to application in three steps
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="border-t-2 border-brand-500 pt-5">
              <p className="text-sm text-ink-500">Step {i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-ink-300">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-800">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">14 interests. 14 career paths.</h2>
            <p className="mt-2 text-ink-300">
              Same input, same result, every time.
            </p>
          </div>
          <Link href="/signup" className={buttonStyles("primary")}>
            Get started free
          </Link>
        </div>
      </section>
    </div>
  );
      }
