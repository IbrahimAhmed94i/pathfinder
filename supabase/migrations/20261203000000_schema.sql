-- Profiles (one per student)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  grade_level text,
  interests text[] not null default '{}',
  skills text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Admins live in their own table; no API policy can write to it
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table public.career_paths (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  career_path_id uuid references public.career_paths(id) on delete set null,
  title text not null,
  organization text not null default '',
  kind text not null check (kind in ('internship','scholarship','program','competition')),
  url text,
  deadline date,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Rule: interest X adds weight W to path P (this drives the recommendations)
create table public.scoring_rules (
  id uuid primary key default gen_random_uuid(),
  interest text not null,
  career_path_id uuid not null references public.career_paths(id) on delete cascade,
  weight int not null check (weight between 1 and 10),
  active boolean not null default true
);

create table public.saved_opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  status text not null default 'saved'
    check (status in ('saved','applied','interview','offer','rejected')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, opportunity_id)
);

-- Helper: is the current user an admin?
create function public.is_admin() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid())
$$;

-- Auto-create a profile when someone signs up
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
-- Row Level Security
alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.career_paths enable row level security;
alter table public.opportunities enable row level security;
alter table public.scoring_rules enable row level security;
alter table public.saved_opportunities enable row level security;

-- Students: only their own profile
create policy "own profile read" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "own profile update" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Students: only their own saved items
create policy "own saved all" on public.saved_opportunities
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Public content: signed-in users read published rows
create policy "read published paths" on public.career_paths
  for select to authenticated using (published);
create policy "read published opportunities" on public.opportunities
  for select to authenticated using (published);
create policy "read active rules" on public.scoring_rules
  for select to authenticated using (active);

-- Admins manage all content
create policy "admin paths" on public.career_paths
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin opportunities" on public.opportunities
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin rules" on public.scoring_rules
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
