# Pathfinder

**Find your path in STEM.** Pathfinder matches students with careers, internships, scholarships and competitions in science, technology, engineering and math, using clear rules that anyone can read and explain. No black box.

**Live demo:** https://pathfinder-sable-eight.vercel.app

## Preview

<img src="docs/screenshots/home-desktop.png" alt="Pathfinder home page" width="640">

<img src="docs/screenshots/home-mobile.png" alt="Home page on a phone" width="180"> <img src="docs/screenshots/careers-mobile.png" alt="Careers page on a phone" width="180"> <img src="docs/screenshots/opportunities-mobile.png" alt="Opportunities page on a phone" width="180">

PASTE_LINK_HERE

## What students can do

- Create an account, confirm their email and sign in securely
- Build a profile with their level of study, interests and skills
- Browse career paths and opportunities
- Get recommendations ranked by a transparent scoring system
- Save opportunities and track each application by hand

## What admins can do

- Add new opportunities with a title, organization, type, career path and link
- Hide or republish opportunities without deleting them
- Career paths and scoring rules are managed in the Supabase dashboard for now

## How recommendations work

Each row in the `scoring_rules` table links one interest to one career path with a weight.

1. The student picks interests in their profile.
2. The weights of the matching rules are added up for each career path.
3. Career paths are ranked by their total score.
4. Opportunities are ranked by the score of their career path, and the ones past their deadline are hidden.

The same interests always produce the same result. Every suggestion shows which interests caused it, so students can understand and trust it.

## Design decisions

- **Rules instead of machine learning.** Weights live in a table that people can read, audit and change. That makes results explainable and repeatable.
- **Security lives in the database.** Row Level Security protects the data even if a page has a bug, instead of relying on the interface to hide things.
- **Admin checks use a database function.** The `admin_users` table stays closed to regular users, and the `is_admin()` function answers the question safely.
- **Content is data, not code.** Opportunities are added and hidden by admins from the dashboard, and careers and scoring rules are rows in the database, so the catalog can grow without a new release.
- **Migrations in the repository.** The database structure is versioned next to the code and can be rebuilt from scratch.

## Tech stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS
- Supabase (Auth and PostgreSQL)
- Vercel (hosting and deployments)

## Data model

| Table | Purpose |
| --- | --- |
| `profiles` | One row per student: name, level of study, interests, skills |
| `career_paths` | The careers students can explore |
| `opportunities` | Internships, scholarships, programs and competitions, linked to a career path |
| `scoring_rules` | Interest to career path weights that power the recommendations |
| `saved_opportunities` | A student's saved opportunities and application status |
| `admin_users` | Users allowed to manage content |

## Security

- Row Level Security is enabled on every table in the `public` schema.
- Students can read and update only their own profile and saved opportunities.
- Career paths, opportunities and scoring rules are readable only when published or active.
- Only admins can change content.
- Pages that need an account redirect signed-out visitors to the login page.
- Only the publishable key is used in the app. The secret service key is never part of this project.
- The Supabase Security Advisor reports no issues.

## Getting started

Requirements: Node.js 20 or newer and a Supabase project.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the values from Supabase (Project Settings, API Keys):

   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```

3. Apply the database migrations from `supabase/migrations` in filename order. Use the Supabase CLI (`supabase db push`) or paste each file into the Supabase SQL Editor.

4. Run the app:

   ```bash
   npm run dev
   ```

## Making someone an admin

Find the user's id in Supabase under Authentication, Users, then add it to the `admin_users` table. The Admin link appears for that user after the next sign in.

## Deployment

The app is deployed on Vercel from the `main` branch, and every push creates a new deployment.

1. Import the repository in Vercel.
2. Add the two environment variables from `.env.example`.
3. In Supabase, go to Authentication, URL Configuration. Set the Site URL to the production URL and add `https://your-domain/**` to the Redirect URLs. Without this, email confirmation links will not work.

## Project structure

```
app/            Pages, server actions and route handlers
components/     Shared UI components
lib/            Supabase clients, recommendation logic, constants
middleware.ts   Keeps the Supabase session fresh
supabase/       Database migrations
```

## Quality checks done

- Signed-out visitors are redirected from the dashboard, profile, recommendations and admin pages
- A regular user cannot see or open the admin area
- Profile changes are saved and change the recommendations
- Saved opportunities and their status persist after a refresh
- Every screen was tested on a phone
- The Supabase Security Advisor reports no issues

## Tests

The recommendation logic is covered by automated tests (Vitest) in `lib/recommendations.test.ts`. They check that:

- Weights of matching rules are added up and career paths are ranked by total
- The same interests always produce the same result
- Interests are matched ignoring case and extra spaces
- Paths with a score of zero are hidden
- Opportunities past their deadline are hidden, and ones with no deadline are kept
- Opportunities are ranked by score, then nearest deadline, then title

Run them with:
## Roadmap

- Admin screens to manage career paths and scoring rules
- Automated tests for the main user flows (the recommendation logic is already covered)
- Reminders before opportunity deadlines
- Arabic language support
- Screenshots and a short demo video in this README
