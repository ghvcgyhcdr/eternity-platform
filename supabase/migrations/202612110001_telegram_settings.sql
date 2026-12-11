create table if not exists public.telegram_settings (
  id integer primary key check (id = 1),
  encrypted_token text not null default '',
  encryption_iv text not null default '',
  chat_id text not null default '',
  enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.telegram_settings enable row level security;

revoke all on public.telegram_settings from public, anon, authenticated;
grant all on public.telegram_settings to service_role;
