-- Week 16 acceptance test: fix F1 "Pedir de todos modos" (ordered_anyway_at).
-- Runs in the SQL editor by impersonating each account (role + JWT "sub"), like
-- w15-rls-test.sql. Everything it creates is rolled back: it leaves NO data.
--
-- Before running: the Week 16 migration has run, and both accounts have signed in once.
-- Edit ONLY the two emails on the lines marked "<-- EDIT".

create temp table if not exists pc_rls_results (
  n serial, check_name text, expected text, actual text
);
truncate pc_rls_results;

do $$
declare
  email_a text := 'PRIMERA_CUENTA@gmail.com';  -- <-- EDIT: account A
  email_b text := 'SEGUNDA_CUENTA@gmail.com';  -- <-- EDIT: account B
  uid_a uuid;
  uid_b uuid;
  cistern_a uuid;
  collection_a uuid;
  share_1 uuid;
  delivery_a uuid;
  n int;
  outcome text;
  names text[] := '{}';
  expected text[] := '{}';
  actual text[] := '{}';
begin
  select id into uid_a from auth.users where email = email_a;
  select id into uid_b from auth.users where email = email_b;
  if uid_a is null or uid_b is null then
    raise exception 'No encontré una de las dos cuentas. ¿Ya entraron las dos a www.pipa-clara.site? ¿Están bien escritos los correos?';
  end if;
  if uid_a = uid_b then
    raise exception 'Pusiste el mismo correo dos veces.';
  end if;

  begin -- everything inside this block is undone at the end

    -- ===== As account A: a collection at 1 of 2 =====
    perform set_config('request.jwt.claims',
      json_build_object('sub', uid_a, 'role', 'authenticated')::text, true);
    set local role authenticated;

    insert into public.pc_cisterns (name, length_m, width_m, max_height_cm, households_count, household_labels)
      values ('PRUEBA RLS W16', 2, 2, 200, 2, array['Casa 1', 'Casa 2'])
      returning id into cistern_a;
    insert into public.pc_collections (cistern_id, price_mxn, fee_mxn)
      values (cistern_a, 1500, 10)
      returning id into collection_a;
    insert into public.pc_collection_shares (collection_id, household_label, amount_mxn)
      values (collection_a, 'Casa 1', 755), (collection_a, 'Casa 2', 755);
    select id into share_1 from public.pc_collection_shares
      where collection_id = collection_a and household_label = 'Casa 1';
    update public.pc_collection_shares set state = 'received' where id = share_1;

    -- The reproduced failure, still there without her choice: 1 of 2 can't become a pipa
    begin
      insert into public.pc_deliveries (cistern_id, liters_claimed, price_mxn, verdict, collection_id, fee_total_mxn)
        values (cistern_a, 10000, 1500, 'consistent', collection_a, 10);
      outcome := 'permitido';
    exception when others then
      outcome := case when sqlstate = '42501' then 'bloqueado' else 'error: ' || sqlerrm end;
    end;
    names := array_append(names, 'A registra la pipa con 1 de 2, sin "pedir de todos modos"');
    expected := array_append(expected, 'bloqueado');
    actual := array_append(actual, outcome);

    -- ===== As account B: can't mark A's collection as ordered anyway =====
    perform set_config('request.jwt.claims',
      json_build_object('sub', uid_b, 'role', 'authenticated')::text, true);
    update public.pc_collections set ordered_anyway_at = now() where id = collection_a;
    get diagnostics n = row_count;
    names := array_append(names, 'B marca "pedir de todos modos" en la colecta de A (filas cambiadas)');
    expected := array_append(expected, '0');
    actual := array_append(actual, n::text);

    -- ===== Back to A: she chooses to order anyway =====
    perform set_config('request.jwt.claims',
      json_build_object('sub', uid_a, 'role', 'authenticated')::text, true);
    update public.pc_collections set ordered_anyway_at = now() where id = collection_a;
    get diagnostics n = row_count;
    names := array_append(names, 'A marca "pedir de todos modos" (filas cambiadas)');
    expected := array_append(expected, '1');
    actual := array_append(actual, n::text);

    insert into public.pc_deliveries (cistern_id, liters_claimed, price_mxn, verdict, collection_id, fee_total_mxn)
      values (cistern_a, 10000, 1500, 'consistent', collection_a, 10)
      returning id into delivery_a;
    names := array_append(names, 'A registra la pipa con 1 de 2, después de elegir pedirla');
    expected := array_append(expected, 'permitido');
    actual := array_append(actual, case when delivery_a is null then 'bloqueado' else 'permitido' end);

    -- The pipa's shares: who paid starts paid, who didn't starts unpaid (what the app inserts)
    insert into public.pc_shares (delivery_id, household_label, amount_mxn, paid)
      values (delivery_a, 'Casa 1', 755, true), (delivery_a, 'Casa 2', 755, false);
    select count(*) into n from public.pc_shares where delivery_id = delivery_a and not paid;
    names := array_append(names, 'Casas que todavía le deben a A');
    expected := array_append(expected, '1');
    actual := array_append(actual, n::text);

    update public.pc_shares set paid = true where delivery_id = delivery_a and household_label = 'Casa 2';
    get diagnostics n = row_count;
    names := array_append(names, 'A marca que Casa 2 ya le pagó (filas cambiadas)');
    expected := array_append(expected, '1');
    actual := array_append(actual, n::text);

    -- The collection is still a frozen record once the pipa exists
    update public.pc_collection_shares set state = 'received'
      where collection_id = collection_a and household_label = 'Casa 2';
    get diagnostics n = row_count;
    names := array_append(names, 'A cambia una parte de la colecta después de pedir (filas cambiadas)');
    expected := array_append(expected, '0');
    actual := array_append(actual, n::text);

    -- ===== As account B: sees nothing of A's =====
    perform set_config('request.jwt.claims',
      json_build_object('sub', uid_b, 'role', 'authenticated')::text, true);
    select count(*) into n from public.pc_shares where delivery_id = delivery_a;
    names := array_append(names, 'B lee quién le debe a A');
    expected := array_append(expected, '0');
    actual := array_append(actual, n::text);

    raise exception 'pc_rls_rollback';
  exception when others then
    if sqlerrm <> 'pc_rls_rollback' then
      names := array_append(names, 'Error inesperado');
      expected := array_append(expected, 'ninguno');
      actual := array_append(actual, sqlerrm);
    end if;
  end;

  insert into pc_rls_results (check_name, expected, actual)
  select names[i], expected[i], actual[i] from generate_subscripts(names, 1) as i;
end $$;

select
  check_name as prueba,
  expected as esperado,
  actual as resultado,
  case when expected = actual then 'PASA' else 'FALLA' end as estado
from pc_rls_results
order by n;
