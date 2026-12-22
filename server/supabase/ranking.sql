-- Elástico FC · ranking de verdade (22/dez/2026)
-- Só cria coisas novas: 1 tabela e 2 funções. Não mexe em nada que já existe. Pode rodar mais de uma vez.
-- O jogo nunca lê nem grava a tabela direto: tudo passa pelas funções, só pra quem está logado. O e-mail nunca sai.

create table if not exists public.kz_ranking (
  user_id uuid not null references auth.users(id) on delete cascade,
  jogo    text not null check (char_length(jogo) between 1 and 40),
  dia     date not null,
  clube   text not null check (char_length(clube) between 1 and 30),
  faixa   smallint not null default 0 check (faixa between 0 and 15),
  pts     smallint not null default 0 check (pts between 0 and 80),
  jogos   smallint not null default 0 check (jogos between 0 and 10),
  v       smallint not null default 0 check (v between 0 and 10),
  gf      smallint not null default 0 check (gf between 0 and 200),
  ga      smallint not null default 0 check (ga between 0 and 200),
  em      timestamptz not null default now(),
  primary key (user_id, jogo, dia)
);
create index if not exists kz_ranking_dia on public.kz_ranking (jogo, dia);
alter table public.kz_ranking enable row level security;
revoke all on public.kz_ranking from anon, authenticated;

-- envia o dia (hoje ou ontem, horário de Brasília). Vale sempre o envio com mais jogos.
create or replace function public.kz_rank_envia(p_jogo text, p_clube text, p_faixa int, p_dias jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare
  u uuid := auth.uid();
  hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  nome text := left(btrim(regexp_replace(coalesce(p_clube, ''), '[<>&"''`\\[:cntrl:]]', '', 'g')), 30);
  x jsonb; d date; j int; w int; p int;
begin
  if u is null then raise exception 'precisa entrar na conta'; end if;
  if char_length(nome) < 1 then raise exception 'clube sem nome'; end if;
  if jsonb_typeof(p_dias) <> 'array' or jsonb_array_length(p_dias) > 3 then raise exception 'dias inválidos'; end if;
  for x in select * from jsonb_array_elements(p_dias) loop
    d := (x->>'d')::date;
    if d < hoje - 1 or d > hoje then continue; end if;
    j := least(greatest(coalesce((x->>'j')::int, 0), 0), 10);
    w := least(greatest(coalesce((x->>'v')::int, 0), 0), j);
    p := least(greatest(coalesce((x->>'p')::int, 0), 0), 8 * w + (j - w));
    insert into public.kz_ranking as r (user_id, jogo, dia, clube, faixa, pts, jogos, v, gf, ga)
    values (u, p_jogo, d, nome, least(greatest(coalesce(p_faixa, 0), 0), 15), p, j, w,
            least(greatest(coalesce((x->>'gf')::int, 0), 0), 200), least(greatest(coalesce((x->>'ga')::int, 0), 0), 200))
    on conflict (user_id, jogo, dia) do update
      set clube = excluded.clube, faixa = excluded.faixa, pts = excluded.pts, jogos = excluded.jogos,
          v = excluded.v, gf = excluded.gf, ga = excluded.ga, em = now()
      where excluded.jogos >= r.jogos;
  end loop;
end $$;

-- tabela de um período (um dia ou uma semana): posição, clube, faixa e pontos. "eu" marca a própria linha.
create or replace function public.kz_rank_tabela(p_jogo text, p_de date, p_ate date)
returns table (pos bigint, clube text, faixa int, pts bigint, jogos bigint, v bigint, sg bigint, eu boolean)
language sql stable security definer set search_path = '' as $$
  with s as (
    select r.user_id,
           (array_agg(r.clube order by r.dia desc))[1] as clube,
           (array_agg(r.faixa order by r.dia desc))[1]::int as faixa,
           sum(r.pts) as pts, sum(r.jogos) as jogos, sum(r.v) as v, sum(r.gf - r.ga) as sg
    from public.kz_ranking r
    where auth.uid() is not null and r.jogo = p_jogo and r.dia between p_de and least(p_ate, p_de + 31)
    group by r.user_id
  ), t as (
    select row_number() over (order by s.pts desc, s.v desc, s.sg desc, s.clube, s.user_id) as pos, s.* from s
  )
  select t.pos, t.clube, t.faixa, t.pts, t.jogos, t.v, t.sg, t.user_id = auth.uid()
  from t where t.pos <= 200 or t.user_id = auth.uid() order by t.pos
$$;

revoke all on function public.kz_rank_envia(text, text, int, jsonb) from public, anon;
revoke all on function public.kz_rank_tabela(text, date, date) from public, anon;
grant execute on function public.kz_rank_envia(text, text, int, jsonb) to authenticated;
grant execute on function public.kz_rank_tabela(text, date, date) to authenticated;

-- 22/dez, 2a leva: empates na tabela e uma função nova que devolve também gols e empates (a antiga continua pra versão antiga do jogo)
alter table public.kz_ranking add column if not exists e smallint not null default 0 check (e between 0 and 10);

-- envia o dia (hoje ou ontem, horário de Brasília). Vale sempre o envio com mais jogos.
create or replace function public.kz_rank_envia(p_jogo text, p_clube text, p_faixa int, p_dias jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare
  u uuid := auth.uid();
  hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  nome text := left(btrim(regexp_replace(coalesce(p_clube, ''), '[<>&"''`\\[:cntrl:]]', '', 'g')), 30);
  x jsonb; d date; j int; w int; p int; e int;
begin
  if u is null then raise exception 'precisa entrar na conta'; end if;
  if char_length(nome) < 1 then raise exception 'clube sem nome'; end if;
  if jsonb_typeof(p_dias) <> 'array' or jsonb_array_length(p_dias) > 3 then raise exception 'dias inválidos'; end if;
  for x in select * from jsonb_array_elements(p_dias) loop
    d := (x->>'d')::date;
    if d < hoje - 1 or d > hoje then continue; end if;
    j := least(greatest(coalesce((x->>'j')::int, 0), 0), 10);
    w := least(greatest(coalesce((x->>'v')::int, 0), 0), j);
    e := least(greatest(coalesce((x->>'e')::int, 0), 0), j - w);
    p := least(greatest(coalesce((x->>'p')::int, 0), 0), 8 * w + (j - w));
    insert into public.kz_ranking as r (user_id, jogo, dia, clube, faixa, pts, jogos, v, e, gf, ga)
    values (u, p_jogo, d, nome, least(greatest(coalesce(p_faixa, 0), 0), 15), p, j, w, e,
            least(greatest(coalesce((x->>'gf')::int, 0), 0), 200), least(greatest(coalesce((x->>'ga')::int, 0), 0), 200))
    on conflict (user_id, jogo, dia) do update
      set clube = excluded.clube, faixa = excluded.faixa, pts = excluded.pts, jogos = excluded.jogos,
          v = excluded.v, e = excluded.e, gf = excluded.gf, ga = excluded.ga, em = now()
      where excluded.jogos >= r.jogos;
  end loop;
end $$;

create or replace function public.kz_rank_tabela2(p_jogo text, p_de date, p_ate date)
returns table (pos bigint, clube text, faixa int, pts bigint, jogos bigint, v bigint, e bigint, gf bigint, sg bigint, eu boolean)
language sql stable security definer set search_path = '' as $$
  with s as (
    select r.user_id,
           (array_agg(r.clube order by r.dia desc))[1] as clube,
           (array_agg(r.faixa order by r.dia desc))[1]::int as faixa,
           sum(r.pts) as pts, sum(r.jogos) as jogos, sum(r.v) as v, sum(r.e) as e, sum(r.gf) as gf, sum(r.gf - r.ga) as sg
    from public.kz_ranking r
    where auth.uid() is not null and r.jogo = p_jogo and r.dia between p_de and least(p_ate, p_de + 31)
    group by r.user_id
  ), t as (
    select row_number() over (order by s.pts desc, s.v desc, s.sg desc, s.clube, s.user_id) as pos, s.* from s
  )
  select t.pos, t.clube, t.faixa, t.pts, t.jogos, t.v, t.e, t.gf, t.sg, t.user_id = auth.uid()
  from t where t.pos <= 200 or t.user_id = auth.uid() order by t.pos
$$;
revoke all on function public.kz_rank_tabela2(text, date, date) from public, anon;
grant execute on function public.kz_rank_tabela2(text, date, date) to authenticated;
