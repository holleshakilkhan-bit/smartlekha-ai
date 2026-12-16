-- SmartLekha AI 2.0 additions. Run AFTER schema.sql. Non-destructive.
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text not null, is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  payment_request_id uuid unique references public.payment_requests(id),
  invoice_no text unique not null, plan text not null, amount_bdt int not null,
  created_at timestamptz not null default now()
);
create table if not exists public.automation_runs (
  job text not null, run_date date not null, detail text,
  created_at timestamptz not null default now(),
  primary key (job, run_date)   -- duplicate prevention for scheduled jobs
);
alter table public.notifications enable row level security;
alter table public.invoices enable row level security;
alter table public.automation_runs enable row level security;
create policy "own notifications read" on public.notifications
  for select using (auth.uid() = user_id);
create policy "own invoices read" on public.invoices
  for select using (auth.uid() = user_id);
-- automation_runs: service role only (no user policies)
