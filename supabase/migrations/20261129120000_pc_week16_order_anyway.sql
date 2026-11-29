-- Week 16 fix F1: "Pedir de todos modos".
-- Reproduced failure: with a collection at 5 of 6 and the water running out, the app AND the
-- database refused to register the pipa. The real encargada orders anyway in that case and
-- covers the gap herself (docs/content/tests.md, Test 1). This lets her choose to do the same.
-- Runs in the shared Supabase project "semestre". Only touches pc_ objects. All or nothing.

begin;

-- When she chose to order before 100%. null = the normal 100% rule.
-- Her choice, recorded with a time; never set by the app on its own.
alter table public.pc_collections
  add column ordered_anyway_at timestamptz;

-- The delivery-insert rule from Week 15, unchanged except for one extra way in:
-- a collection may become a pipa when every share is received (as before) OR when she
-- explicitly ordered it anyway. Still only her own collection, on the same cistern.
drop policy pc_deliveries_collection_insert on public.pc_deliveries;
create policy pc_deliveries_collection_insert on public.pc_deliveries
  as restrictive for insert to authenticated
  with check (
    collection_id is null
    or (
      exists (select 1 from public.pc_collections c
              where c.id = collection_id and c.organizer_id = (select auth.uid())
                and c.cistern_id = pc_deliveries.cistern_id)
      and exists (select 1 from public.pc_collection_shares s
                  where s.collection_id = pc_deliveries.collection_id)
      and (
        not exists (select 1 from public.pc_collection_shares s
                    where s.collection_id = pc_deliveries.collection_id and s.state <> 'received')
        or exists (select 1 from public.pc_collections c
                   where c.id = pc_deliveries.collection_id and c.ordered_anyway_at is not null)
      )
    )
  );

-- Nothing else changes: the collection's shares are still frozen once the pipa is registered
-- (pc_collection_shares_frozen). Who still owes her is tracked on the pipa's own shares
-- (pc_shares.paid = false), which she already marks as paid one by one.

commit;
