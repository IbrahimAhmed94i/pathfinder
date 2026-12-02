create unique index scoring_rules_path_interest_unique
  on public.scoring_rules (career_path_id, lower(btrim(interest)));

create index opportunities_career_path_id_idx
  on public.opportunities (career_path_id);

create index saved_opportunities_opportunity_id_idx
  on public.saved_opportunities (opportunity_id);

alter table public.opportunities
  add constraint opportunities_url_http_check
  check (url is null or url ~* '^https?://');
