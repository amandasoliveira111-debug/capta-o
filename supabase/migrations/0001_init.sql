-- CKS — Captação Shark para Sites — schema inicial
-- Aplicar manualmente via Supabase Dashboard > SQL Editor.

create extension if not exists "pgcrypto";

create type public.site_status as enum ('NO_SITE', 'HAS_SITE', 'NEEDS_VERIFICATION');
create type public.lead_score_bucket as enum ('alta', 'media', 'baixa');
create type public.crm_status as enum (
  'novo', 'contato_realizado', 'respondeu', 'interessado',
  'proposta_enviada', 'cliente', 'sem_interesse'
);
create type public.status_filtro as enum ('sem_site', 'com_site', 'todos');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null default '',
  email text,
  whatsapp_message_template text not null default
    'Olá, {{nome}}! 👋 Vi que sua empresa aparece no Google, mas ainda não encontrei um site oficial. Posso te mostrar uma ideia rápida de como isso pode trazer mais clientes?',
  default_quantidade smallint not null default 25 check (default_quantidade in (10,25,50,100)),
  default_estado text,
  default_cidade text,
  default_nicho text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  estado text not null,
  cidade text not null,
  bairro text,
  nicho text not null,
  quantidade_solicitada smallint not null check (quantidade_solicitada in (10,25,50,100)),
  status_filtro public.status_filtro not null default 'sem_site',
  result_count int not null default 0,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  search_id uuid not null references public.searches(id) on delete cascade,
  nome text not null,
  nicho text not null,
  estado text not null,
  cidade text not null,
  bairro text,
  endereco text,
  telefone_raw text,
  telefone_normalizado text,
  instagram_handle text,
  google_maps_url text,
  rating numeric(2,1),
  review_count int,
  horario_funcionamento text,
  descricao text,
  site_status public.site_status not null,
  site_status_matched_field text,
  lead_score smallint not null check (lead_score between 0 and 100),
  lead_score_bucket public.lead_score_bucket not null,
  crm_status public.crm_status not null default 'novo',
  notes text not null default '',
  is_favorito boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index searches_user_id_created_at_idx on public.searches (user_id, created_at desc);
create index leads_user_id_created_at_idx on public.leads (user_id, created_at desc);
create index leads_search_id_idx on public.leads (search_id);
create index leads_user_id_favorito_idx on public.leads (user_id, is_favorito);
create index leads_user_id_crm_status_idx on public.leads (user_id, crm_status);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger leads_set_updated_at before update on public.leads
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, nome, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', ''), new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.searches enable row level security;
alter table public.leads enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);

create policy "searches_select_own" on public.searches for select using (auth.uid() = user_id);
create policy "searches_insert_own" on public.searches for insert with check (auth.uid() = user_id);
create policy "searches_delete_own" on public.searches for delete using (auth.uid() = user_id);

create policy "leads_select_own" on public.leads for select using (auth.uid() = user_id);
create policy "leads_insert_own" on public.leads for insert with check (auth.uid() = user_id);
create policy "leads_update_own" on public.leads for update using (auth.uid() = user_id);
create policy "leads_delete_own" on public.leads for delete using (auth.uid() = user_id);
