-- SmartLekha AI — database schema + Row Level Security
-- Run in Supabase Dashboard > SQL Editor.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  plan text not null default 'free' check (plan in ('free','basic','pro','premium')),
  plan_expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tool text not null,
  input text not null,
  output text not null,
  created_at timestamptz not null default now()
);
create index generations_user_time_idx on public.generations (user_id, created_at desc);

create table public.payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('basic','pro','premium')),
  method text not null check (method in ('bkash','nagad')),
  sender_number text not null,
  trx_id text not null unique,
  amount_bdt int not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

-- Auto-create a profile row on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end $$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security: users can only touch their own rows.
-- Plan changes happen ONLY via the service role (admin API route),
-- so there is deliberately no UPDATE policy on profiles for users.
alter table public.profiles enable row level security;
alter table public.generations enable row level security;
alter table public.payment_requests enable row level security;

create policy "own profile read"   on public.profiles
  for select using (auth.uid() = id);
create policy "own generations read"   on public.generations
  for select using (auth.uid() = user_id);
create policy "own generations insert" on public.generations
  for insert with check (auth.uid() = user_id);
create policy "own payments read"   on public.payment_requests
  for select using (auth.uid() = user_id);
create policy "own payments insert" on public.payment_requests
  for insert with check (auth.uid() = user_id and status = 'pending');
