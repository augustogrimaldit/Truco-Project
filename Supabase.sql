create table public.truco_rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  player1 uuid not null references auth.users(id) on delete cascade,
  player2 uuid references auth.users(id) on delete set null,
  state jsonb not null,
  version bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint distinct_players check (
    player2 is null or player1 <> player2
  )
);

alter table public.truco_rooms enable row level security;

create policy "Members can read their room"
on public.truco_rooms
for select
to authenticated
using (
  auth.uid() = player1 or auth.uid() = player2
);

revoke all on public.truco_rooms from anon, authenticated;
grant select on public.truco_rooms to authenticated;

create or replace function public.create_truco_room(i_state jsonb)
returns setof public.truco_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_code text;
  v_room public.truco_rooms;
begin
  if v_uid is null then
    raise exception 'Iniciá una sesión anónima primero.';
  end if;

  if i_state is null or jsonb_typeof(i_state) <> 'object' then
    raise exception 'Estado inicial inválido.';
  end if;

  if (
    select count(*)
    from public.truco_rooms
    where player1 = v_uid
      and created_at > now() - interval '1 hour'
  ) >= 20 then
    raise exception 'Demasiadas salas recientes. Esperá antes de crear otra.';
  end if;

  loop
    v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    begin
      insert into public.truco_rooms(code, player1, state)
      values (v_code, v_uid, i_state)
      returning * into v_room;
      exit;
    exception when unique_violation then
      null;
    end;
  end loop;

  return next v_room;
end;
$$;

create or replace function public.join_truco_room(i_code text)
returns setof public.truco_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_room public.truco_rooms;
begin
  if v_uid is null then
    raise exception 'Iniciá una sesión anónima primero.';
  end if;

  select *
  into v_room
  from public.truco_rooms
  where code = upper(trim(i_code))
  for update;

  if not found then
    raise exception 'No se encontró esa sala.';
  end if;

  if v_uid = v_room.player1 or v_uid = v_room.player2 then
    return next v_room;
    return;
  end if;

  if v_room.player2 is not null then
    raise exception 'La sala ya está completa.';
  end if;

  update public.truco_rooms
  set player2 = v_uid,
      version = version + 1,
      updated_at = now()
  where id = v_room.id
  returning * into v_room;

  return next v_room;
end;
$$;

create or replace function public.update_truco_room(
  i_id uuid,
  i_version bigint,
  i_state jsonb
)
returns setof public.truco_rooms
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_room public.truco_rooms;
begin
  if v_uid is null then
    raise exception 'Sesión no disponible.';
  end if;

  if i_state is null or jsonb_typeof(i_state) <> 'object' then
    raise exception 'Estado inválido.';
  end if;

  select *
  into v_room
  from public.truco_rooms
  where id = i_id
    and (player1 = v_uid or player2 = v_uid)
  for update;

  if not found then
    raise exception 'No tenés acceso a esa sala.';
  end if;

  if v_room.player2 is null then
    raise exception 'Esperá al segundo jugador.';
  end if;

  if v_room.version <> i_version then
    raise exception 'La sala cambió. Se actualizó la pantalla; intentá de nuevo.';
  end if;

  update public.truco_rooms
  set state = i_state,
      version = version + 1,
      updated_at = now()
  where id = i_id
  returning * into v_room;

  return next v_room;
end;
$$;

revoke all on function public.create_truco_room(jsonb) from public;
revoke all on function public.join_truco_room(text) from public;
revoke all on function public.update_truco_room(uuid, bigint, jsonb) from public;

grant execute on function public.create_truco_room(jsonb) to authenticated;
grant execute on function public.join_truco_room(text) to authenticated;
grant execute on function public.update_truco_room(uuid, bigint, jsonb) to authenticated;

alter publication supabase_realtime add table public.truco_rooms;
