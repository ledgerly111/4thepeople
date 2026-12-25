-- The usage limit of the website's chat, Byte (functions/website-byte). It lives in the Typing Centre
-- project but stands alone: its own schema, and one function that only the server key may call.
-- It keeps no messages and no addresses: `who` is a hash that changes every day.
create schema if not exists website_byte;
revoke all on schema website_byte from public, anon, authenticated;

create table if not exists website_byte.hits (
  who text not null,
  day date not null default current_date,
  n integer not null default 0,
  minute timestamptz not null default now(),
  m integer not null default 0,
  primary key (who, day)
);
alter table website_byte.hits enable row level security;
revoke all on website_byte.hits from public, anon, authenticated;

-- Counts one question. ok, or what is full: this minute, this visitor's day, or the site's day.
create or replace function public.website_byte_take(p_who text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  mine website_byte.hits;
  total integer;
begin
  if p_who !~ '^[0-9a-f]{64}$' then return 'bad'; end if;
  insert into website_byte.hits as h (who, day, n, minute, m)
  values (p_who, current_date, 1, date_trunc('minute', now()), 1)
  on conflict (who, day) do update
    set n = h.n + 1, m = case when h.minute = excluded.minute then h.m + 1 else 1 end, minute = excluded.minute
  returning * into mine;
  if mine.m > 10 then return 'minute'; end if;
  if mine.n > 100 then return 'day'; end if;
  insert into website_byte.hits as h (who, day, n) values ('*', current_date, 1)
  on conflict (who, day) do update set n = h.n + 1
  returning n into total;
  if total = 1 then delete from website_byte.hits where day < current_date - 2; end if;
  if total > 2000 then return 'site'; end if;
  return 'ok';
end $$;
revoke all on function public.website_byte_take(text) from public, anon, authenticated;
grant execute on function public.website_byte_take(text) to service_role;
