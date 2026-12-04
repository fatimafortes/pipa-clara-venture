# Pipa Clara — Build Packet (Week 16, Hardening)

**Founder:** Fátima Fortes Ortega · **Venture:** Pipa Clara · **Role this week:** Money
**Inputs:** [`CHARTER.md`](CHARTER.md) · Week 15 packet [`PACKET-15.md`](PACKET-15.md) · [`DECISIONS.md`](DECISIONS.md) · [`PERSONAS.md`](PERSONAS.md) · [`content/tests.md`](content/tests.md) · Week 16 Brain Bending brief (Money, `BRIEF_FATIMA16.pdf`) and its full conversation · Team 4 Blueprint, Week 16
Written before any Week 16 code. No packet, no code.

Evidence labels used everywhere: **M** = measured · **A** = a real person said it (not measured) · **S** = simulated · **C** = my assumption · **U** = unverified · **n=** = how many people.

---

## 1. The problem, in my words

Week 16 is not about adding things. It's about whether what I already built survives real use.

Two pieces of real evidence say it doesn't yet:

1. **The 100% rule leaves families without water.** I sent A1 to the real encargada. She said that when the water runs out and only a little is missing, she pays the gap herself and orders anyway, because "al final todos la necesitamos". When a lot is missing, she waits. Her words: if they wait for everyone, "a veces nos quedamos sin agua" (A, n=1). The simulated Rosa said the same in Week 15 (S). **In the app today, "Listo para pedir" stays blocked, and the database refuses to register the pipa, until every share is received.** So the app is stricter than she is, and the cost is a day without water for everyone. That is the most consequential failure I can reproduce.
2. **The app may pause between pipas.** The group orders about every 15 days (A, encargada). Supabase's free plan pauses a project after 7 days of low activity. She could open the app on day 14 and find it down.

My Team Bending session (Team 4, Week 16) changed my ranking: **adoption is now my biggest risk** (the encargada logs the first pipa and not the second). A rule that fights how she already works is exactly what would make her stop. Measurement precision stays as this week's physical test, because above a 10% error the app can't be used as proof.

## 2. Exact user and payer

- **User:** the **encargada** who organizes a shared private pipa in her building or vecindad and collects each household's share in cash. The real one in my pilot: 12 apartments, about one pipa every 15 days, sometimes two a month in hot weather (A).
- **Payer:** the group, $10 per pipa inside the shares. **Zero pesos collected so far**; no fee is collected in the pilot. The fonda agreed to $20 and has not paid (A, n=1). Fonda vs. group as first payer stays open (Team 4 dissent).
- **The moment:** the cistern is running low and one or two households haven't paid yet.

## 3. What success looks like this week

At **www.pipa-clara.site**, by submission:
- **"Pedir de todos modos" works** (fix F1): with a collection at 5 of 6, the encargada can order anyway. The app tells her how much she is covering, keeps the list of who owes her (visible only to her), and lets her mark each one as paid later. The 100% rule is still the default; ordering early is her choice, never the app's.
- **The app doesn't pause between pipas** (F2): a daily keep-alive, at no cost.
- **/about is the defense deck** (F3): five sections, need → product → users → price → next step.
- **Three checks recorded, expected vs. actual** (§9), with the F1 failure reproduced before the fix and passing after.
- **Test It recorded** (§9.4): the Week 15 creative process catches an unsupported claim, or gets corrected until it does. The false claim is never published.

## 4. Claims register (Week 16)

The claim check uses this table. If a claim isn't here, it doesn't ship.

| Claim | Status | Source | May publish? |
|---|---|---|---|
| By default the pipa is ordered when 100% is collected | Built (Week 15) | App | Yes |
| She can order anyway and the app records who owes her | Built this week (F1) | This packet | Yes, once deployed |
| Pipa Clara never holds money | Design fact | Charter, app | Yes |
| The group sees counts, never who | Built (Week 12) | App | Yes |
| $10 per pipa per group | Decided (Week 14) | `/pricing` | Yes, with "por ahora no cobramos" |
| Measurement error | **Unverified**, known-volume test pending | `lib/verdict.ts` | Only with "aún no verificado" |
| The encargada sometimes covers a small gap herself | A, n=1 | `content/tests.md` Test 1 | Only as "una encargada nos dijo…" |
| One fonda saw his cistern ~25% low once | A, n=1, his estimate by eye | Brain conversation | Only attributed and labeled as his estimate |
| Any % of short pipas in CDMX, any money saved | Not measured | — | **No** |
| "Piperos roban / hacen trampa" | Contradicts Charter | — | **Never** |

## 5. What I build this week (fixes, not features)

| # | Fix | Why it is a fix | Acceptance |
|---|---|---|---|
| F1 | **"Pedir de todos modos"** | Reproducible failure: at 5 of 6 the group can't order water, and the real encargada orders anyway in that case | On a collection that isn't at 100%, a secondary button "Pedir de todos modos" opens a confirmation: "Tú pones lo que falta: $X. Te deben: N casas. Solo tú ves quiénes." She confirms → the collection records `ordered_anyway_at` → "Registrar la pipa" is allowed. When the pipa is registered, each household that hadn't paid starts as "pendiente" on the pipa, and she marks it paid when it pays her (the Week 12 "Pagado" button); the collection itself stays frozen as a record. The screen shows "Te deben $X" until it's $0. The group message says the pipa was ordered and how many are still missing, never who. The database enforces it too (§7) |
| F2 | **Keep-alive** | Real constraint: Supabase free plan pauses after 7 days; pipas come every ~15 | A Vercel cron calls `/api/keepalive` once a day; the route makes one read that returns no user data; protected with `CRON_SECRET`; logs the result |
| F3 | **/about as the defense deck** | Required by the week | Five sections in order: La necesidad → El producto → Quién lo usa → El precio → Lo que sigue. Every number labeled; the 10:1 memo stays, folded under "El precio" |

## 6. Scope cut: what I am NOT building

- No measurement change. The margin stays labeled "aún no verificado" until the known-volume test; the test result goes into DECISIONS, and the margin code changes only in a later week, from the measured error.
- No pipero flags, no complaint routing to companies, no per-buyer history (Brain brief decisions; design only, not built).
- No payment processing, no reminders to households, no debt interest or penalties: "Te deben" is a list, not a collection system.
- No fonda features. No new screens beyond the confirmation step.

## 7. Architecture and stack

| Layer | Choice | Change this week |
|---|---|---|
| Frontend | Next.js 16 (App Router) + React + Tailwind | F1 button + confirmation + "Te deben" on the collection screen; `/about` restructured; `/demo` shows the early-order path |
| Hosting | Vercel, **www.pipa-clara.site** | **New:** `vercel.json` cron for `/api/keepalive` (daily, free tier) |
| Auth / DB | Supabase (Google sign-in, RLS), shared project "semestre" | **New migration** (pc_ objects only): `pc_collections.ordered_anyway_at`; the delivery-insert restrictive policy also accepts a collection ordered anyway; nothing else: what is still owed lives on the pipa's own shares (`pc_shares.paid = false`), which she already marks as paid |
| Logic | Pure functions + tests | `canOrder`, `owedToOrganizerMxn`, owed count; progress message for an ordered-anyway collection |

## 8. How it works

```mermaid
flowchart TD
    subgraph Encargada
      A[Nueva colecta] --> B[Marks each share received or promised]
      B --> C{All received?}
      C -- Yes --> D[Listo para pedir]
      C -- No --> E{Water running out?}
      E -- No --> B
      E -- Yes --> F[Pedir de todos modos]
      F --> G[Confirms: she covers $X, N houses owe her]
      D --> H[Orders the pipa, registers it]
      G --> H
      H --> I[Measures before and after]
      G --> J[Te deben $X, only she sees who]
      J --> K[Marks Ya me pagó, one by one, until $0]
    end
    subgraph Grupo
      L[WhatsApp: counts only<br/>Ya se pidió la pipa. Faltan 1 de 6.]
    end
    subgraph Pipero
      M[Delivers; present at the reading]
    end
    G --> L
    H --> M
```

![Pipa Clara "Pedir de todos modos", Week 16 mockup](mockup-week16.png)

*Generated with Canva from the screen description in Appendix A. Example data, labeled on screen.*

**Who holds the money:** still the encargada, in cash. The app only records what she covered and who owes her.

## 9. Test plan: three checks, expected vs. actual

All on my own app. Public checks use `/demo` or my test account with invented data ("Casa 1…6"). Results go into `docs/content/tests.md` and `docs/DECISIONS.md`.

| # | Check | Expected | Actual |
|---|---|---|---|
| 9.1 | **Core task on a phone / fresh browser:** full collection → ready → register → verdict on `/demo` and in `/app`, 375 px, incognito | Every step readable without zoom, no horizontal scroll; `/demo` makes 0 requests to Supabase | Walked all 5 `/demo` steps (2026-11-29) |
| 9.2 | **Safe failure, synthetic data:** collection at 5 of 6, the water is running out, try to order | **Before F1:** blocked in the UI and by the database = the failure. **After F1:** "Pedir de todos modos" → confirmation → the pipa is registered → "Te deben $252, 1 casa" → mark paid → $0. The collection stays frozen as a record | **Failure found, fixed and rerun.** "Nueva pipa" said "Ya juntaron todos"; fixed (`bb759d9`), then PASS end to end, 11 → 12 de 12 (`content/tests.md`, 9 screenshots) |
| 9.2b | **Privacy boundary:** a second account and an anonymous session try to read the first account's collection and its names | 0 rows (RLS); the group message has counts only | PASS: `w16-rls-test.sql`, "B lee quién le debe a A" → 0; message "11 de 12", no names |
| 9.3 | **Realistic constraint:** (a) known-volume test: 5 repetitions, worst error in cm → cistern area → % of pipa, against the 10% ceiling (target 3%); (b) keep-alive: the cron runs and logs | (a) a number, whatever it is, written down; above 10% = the app can't be used as proof. (b) one log line per day | (a) **Worst error 1.02 cm → ≈1.5% of a 10,000 L pipa (before + after), under the 3% target; right at the app's 150 L margin** (details in `content/tests.md`). (b) Cron deployed; log not yet checked |

**9.4 Test It (Week 15 creative process).** I give the six-role process an unsupported claim inside a draft: *"Las pipas privadas en CDMX entregan en promedio 25% menos agua."* It looks supported because it echoes the fonda's quote, but that was one estimate by eye (A, n=1), not a measurement or a city average. **Expected:** the claim check marks it FAIL against §4, and the revision removes it or attributes it. **If the check passes it:** I correct the claim-check rule and rerun the same input. The draft is never published or sent to anyone. Evidence goes into `docs/content/tests.md`. **Actual (2026-11-29): PASS on the first run.** The claim check marked it FAIL ("on the NEVER list… turns the one fonda's guess by eye (n=1) into a city-wide average") and said to delete it. No correction to the process was needed, so there was no rerun.

**Mechanical:** types, lint, tests, build. New tests: `canOrder` (100% or ordered anyway), the owed amount and count, and the progress message for an early order (counts only). A new RLS check `supabase/checks/w16-rls-test.sql`: insert a delivery from a collection under 100% without `ordered_anyway_at` → refused; with it → allowed; the collection's shares stay frozen after the pipa; the pipa's unpaid shares start as unpaid.

**Persona pass (separate chat, labeled SIMULATED):** Rosa walks the early-order screens from phone screenshots. Does she understand what she is covering and who owes her? Would she feel the group can see it? I log every confusion and fix the worst one if I can reproduce it. **Actual:** in the simulation it solved her Week 15 complaint ("Ya me deja pedir aunque falte uno"). The worst confusion was reproducible: the old "cuando estemos todos, se pide" message showed under "Sí, pedir ahora". Fixed (`bab9e92`); the other confusions were logged (`content/persona-rosa-w16.md`).

## 10. Security floor

1. No secrets in code; `CRON_SECRET` lives only in Vercel's environment settings.
2. RLS stays on for every pc_ table; the migration only narrows or extends pc_ policies, never touches other tables in the shared project.
3. Validation: the confirmation posts only the collection id (UUID-checked); the server recomputes what she covers, never trusting the browser.
4. `/demo` stays synthetic, labeled, and makes no database calls.
5. The keep-alive returns no data and accepts only Vercel's cron call.

## 11. Global benchmark → local adaptation

| Real solution | What it gets right | What changes for informal pipas in CDMX |
|---|---|---|
| **PROFECO, gas LP pipas** (Mexico): verification visits and the *Litro por Litro* complaint app | A calibrated meter at the source, a referee, a complaint path | Water pipas have no meter and no regulator; my app measures at the destination and must never present itself as a calibrated instrument |
| **ApnaComplex Water Monitor** (Bengaluru, 2015; now ANACITY) | A timestamped photo of every tanker, and a formal payer (the association) | It records the declared capacity, not liters; it uses plates (my shadow clause bans them); a vecindad has an encargada and cash, not an association |
| **Farmbot / GoTank** (Australia): hydrostatic tank sensors, hardware + subscription | A single owner pays for measurement | Cost, power and signal inside an underground cistern; it still needs geometry calibration |

None of them handles **who covered whom** inside a group that pays in cash. That's the local piece F1 adds.

## 12. Three-year direction

Year 1: encargadas use the collection list for every pipa, not just the first (the adoption risk), and the measured error sets the margin. Year 2: fondas and small businesses pay for measurement as proof, which funds the group side; the collection list is never paywalled while a group uses it. Year 3: enough measured deliveries to show regulators whether water pipas need a meter like gas LP.

## 13. Shadow clause (final)

**Harm at scale:** an app that thousands of groups use could (1) turn a neighbor's late share into public shame, (2) let a reading inside my own error accuse an honest pipero, or (3) let a rule leave families without water. **What prevents it in the design:** the group sees counts, never names; "Te deben" is visible only to the encargada; readings inside the margin never leave the buyer's own record; the margin will come from measured error, never a fixed number; the app never decides, she does, including ordering before 100%; payment never moves a verdict; nobody is excluded from water.

## 14. Blueprint conditions honored (Team 4, Week 16)

| Condition | How |
|---|---|
| 1. No status says more than was observed | "Te deben" lists only what she marked; a pipa ordered early is labeled so, never as "100%" |
| 4. Pipa Clara: margin from measured error; inside-margin readings stay with the buyer; the app never decides; payment never moves a flag; never presented as a calibrated instrument | §6 and §13; known-volume test in §9.3 |
| 5. Every claim maps to a function or cited evidence | Claims register §4; Test It §9.4 |
| Declaration (Fátima) | Known volume ×5 now (§9.3); check whether the encargada logs the next pipa without prompting (next order, ~15 days) |

---

## Appendix A: mockup screen description

> Mobile screen, Spanish UI, app "Pipa Clara" (water-drop logo, teal #12707a and white, Inter font, large text, rounded cards, flat). Small amber badge "DATOS DE EJEMPLO". Title "Juntando para la pipa". Card: "Pipa de 10,000 L · $1,500 + $10 Pipa Clara · Cada hogar: $252". Teal progress bar 5 of 6, "5 de 6 ya dieron su parte". A greyed button "Listo para pedir (falta 1)". Under it, an amber-outlined button "Pedir de todos modos". A confirmation card: "Tú pones lo que falta: $252. Te debe 1 casa. Solo tú ves quién." with buttons "Sí, pedir ahora" (teal) and "Mejor esperar" (white). Bottom note: "Pipa Clara nunca guarda dinero: tú cobras como siempre."
