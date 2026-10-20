-- Applied to Supabase project "Website Project" (yahsnwmsgynkqteecece) on 2026-10-20
-- as migration create_leads_table. Kept here for reference.
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) <= 320 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company text check (char_length(company) <= 200),
  phone text check (char_length(phone) <= 50),
  reason text not null check (char_length(reason) <= 200),
  message text not null check (char_length(message) between 1 and 5000),
  page text check (char_length(page) <= 300),
  source text not null default 'bhanu.digital' check (char_length(source) <= 100),
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed', 'spam')),
  notes text
);

comment on table public.leads is 'Leads from the Connect with me form on bhanu.digital. The website can only insert; read them in the Supabase dashboard.';

create index leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- The website (anon / publishable key) may only add new leads, never read, edit or delete them.
revoke all on public.leads from anon, authenticated;
grant insert (name, email, company, phone, reason, message, page, source) on public.leads to anon;

create policy "Website can submit leads"
  on public.leads for insert
  to anon
  with check (true);
