-- ============================================================
-- Configuração do banco da área de admin (Supabase)
-- Cole tudo em: Supabase > SQL Editor > New query > Run
-- ============================================================

-- 1. Tabela de resultados (antes e depois)
create table if not exists public.resultados (
  id          uuid primary key default gen_random_uuid(),
  aluno       text not null,
  tempo       text default '',
  objetivo    text default '',
  destaque    text default '',
  foto_antes  text not null,
  foto_depois text not null,
  ordem       integer default 0,
  publicado   boolean default true,
  created_at  timestamptz default now()
);

alter table public.resultados enable row level security;

-- Visitantes do site só leem o que está publicado
drop policy if exists "visitantes leem publicados" on public.resultados;
create policy "visitantes leem publicados" on public.resultados
  for select to anon using (publicado = true);

-- O admin (usuário logado) lê e altera tudo
drop policy if exists "admin gerencia" on public.resultados;
create policy "admin gerencia" on public.resultados
  for all to authenticated using (true) with check (true);

-- 2. Pasta pública para as fotos
insert into storage.buckets (id, name, public)
values ('resultados', 'resultados', true)
on conflict (id) do nothing;

drop policy if exists "admin envia fotos" on storage.objects;
create policy "admin envia fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'resultados');

drop policy if exists "admin altera fotos" on storage.objects;
create policy "admin altera fotos" on storage.objects
  for update to authenticated using (bucket_id = 'resultados');

drop policy if exists "admin apaga fotos" on storage.objects;
create policy "admin apaga fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'resultados');

-- 3. Depois de rodar este script:
--    Authentication > Users > Add user  (e-mail e senha do Renato)
--    Authentication > Sign In / Providers > desligue "Allow new users to sign up"
--    (assim ninguém além do admin consegue criar conta)

-- ============================================================
-- 4. Reforço (opcional, pode rodar a qualquer momento)
-- Limita a pasta de fotos a imagens de até 5 MB.
-- ============================================================
update storage.buckets
set file_size_limit = 5242880,
    allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png']
where id = 'resultados';
