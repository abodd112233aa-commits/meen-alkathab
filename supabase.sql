-- مين الكذاب؟ : شغّل هذا الملف مرة واحدة في Supabase ← SQL Editor ← Run
-- اللعبة تتزامن عبر Realtime Broadcast (ما يحتاج جداول). الجدول هنا فقط لحجز كود الغرفة
-- حتى لا تحصل شاشتان على نفس الكود. لا يُحفظ فيه أي سؤال أو إجابة أو اسم لاعب.

create table if not exists public.rooms (
  code       text primary key check (code ~ '^[0-9]{4}$'),
  secret     text not null,
  created_at timestamptz not null default now()
);

-- الجدول مقفل تماماً على المتصفح؛ الوصول فقط عبر الدالة
alter table public.rooms enable row level security;
revoke all on public.rooms from anon, authenticated;

create or replace function public.claim_room(p_code text, p_secret text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.rooms where created_at < now() - interval '12 hours';
  insert into public.rooms (code, secret) values (p_code, p_secret) on conflict (code) do nothing;
  return exists (select 1 from public.rooms where code = p_code and secret = p_secret);
end;
$$;

revoke all on function public.claim_room(text, text) from public;
grant execute on function public.claim_room(text, text) to anon, authenticated;
