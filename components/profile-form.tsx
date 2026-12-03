"use client";

import { useActionState } from "react";
import { updateProfile, type ProfileState } from "@/app/profile/actions";
import { Button } from "@/components/ui/button";
import { GRADE_LEVELS, INTERESTS } from "@/lib/constants";

export type ProfileData = {
  full_name: string;
  grade_level: string;
  interests: string[];
  skills: string[];
};

const inputClass =
  "w-full rounded-xl border border-ink-700 bg-ink-900 px-4 py-2.5 text-sm text-ink-100 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500";

export function ProfileForm({ initial }: { initial: ProfileData }) {
  const [state, action, pending] = useActionState<ProfileState, FormData>(
    updateProfile,
    undefined
  );

  return (
    <form
      key={JSON.stringify(initial)}
      action={action}
      className="mt-8 space-y-8"
    >
      <div>
        <label htmlFor="full_name" className="mb-1.5 block text-sm font-medium">
          Full name
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          required
          defaultValue={initial.full_name}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="grade_level" className="mb-1.5 block text-sm font-medium">
          Level of study
        </label>
        <select
          id="grade_level"
          name="grade_level"
          required
          defaultValue={initial.grade_level}
          className={inputClass}
        >
          <option value="" disabled>
            Choose your level
          </option>
          {GRADE_LEVELS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Your interests</legend>
        <p className="mb-3 text-sm text-ink-500">
          Pick everything that sparks your curiosity. We use this to recommend
          careers and opportunities.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {INTERESTS.map((i) => (
            <label
              key={i}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-ink-700 bg-ink-900 px-4 py-3 text-sm transition hover:border-ink-500 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-500/10"
            >
              <input
                type="checkbox"
                name="interests"
                value={i}
                defaultChecked={initial.interests.includes(i)}
                className="h-4 w-4 accent-brand-500"
              />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="skills" className="mb-1.5 block text-sm font-medium">
          Skills
        </label>
        <input
          id="skills"
          name="skills"
          type="text"
          defaultValue={initial.skills.join(", ")}
          className={inputClass}
          placeholder="Python, Excel, public speaking"
        />
        <p className="mt-1.5 text-xs text-ink-500">Separate skills with commas.</p>
      </div>

      {state?.error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="rounded-lg border border-brand-500/30 bg-brand-500/10 px-3 py-2 text-sm text-brand-300">
          Your profile has been saved.
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full py-3 sm:w-auto">
        {pending ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
      }
