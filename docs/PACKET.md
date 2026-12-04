# Pipa Clara: Build Packet (Week 17, Demo Day)

**Founder:** Fátima Fortes Ortega · **Venture:** Pipa Clara · **Role this week:** Adversary
**Inputs:** Week 16 packet (`PACKET-16.md`) · `DECISIONS.md` · `content/tests.md` · `content/persona-rosa-w16.md` · Week 17 Brain Bending brief (Adversary, `BRIEF_FATIMA17.pdf`) and its full conversation · Team 4 Demo Circle tally (Week 17)
**Live:** www.pipa-clara.site · **Repo:** github.com/fatimafortes/pipa-clara-venture

**Evidence labels:** M = measured · A = a real person said it (not measured) · S = simulated · C = my assumption · U = unverified · n= = how many people.

Week 17 adds no features. It organizes what exists, corrects what I overstated, and runs my creative process once for a different audience (§6).

---

## 1. Where everything is

| Function | Where | Status |
|---|---|---|
| Home | `/` | Live |
| Product | `/product` ("Cómo funciona") | Live |
| Pricing + simulator | `/pricing` | Live; "$0 cobrados" |
| About: defense deck (5 parts), 10:1 memo, shadow clause | `/about` | Live; the 10:1 memo sits inside "4 · El precio" |
| Demo, no account | `/demo` | Live; example data only, makes no database calls |
| The real app | `/app` | Google sign-in; RLS per account |
| Docs, prompt library, build log | `docs/` in the repo, linked in the site footer | `DECISIONS.md` is the build log; `content/A1/` is the prompt library of the six roles |
| Dashboard (honest activity) | `/actividad` | New this week: counts entered by hand, with their date and label |
| Privacy | `/privacidad` | Live; deletion on request; this week adds "all records are deleted when the pilot ends" |

## 2. Users, reported honestly

Ten distinct real external users is the target. Counts as of 2026-12-04:

| Kind | Count | Evidence | Label |
|---|---|---|---|
| Outreach: people I contacted or interviewed | 12 | Interviews and conversations (the encargada, the fonda, one pipero, 5 people who receive pipas, others); 3 more discarded because they use the free government pipa | A |
| Observed use: people or groups who entered data in the app | at least 8 | App records; my own count, not exact | M, approximate |
| Repeat use: entered data more than once | about 4 | My own count | M, approximate |
| Willingness to pay | 1 (the fonda, MXN 20 per pipa, verbal) | Conversation, Week 14 | A, n=1; MXN 0 collected |

**Important limitation:** the observed use is **real data from real past deliveries, entered after the delivery**. No delivery has happened live through the app yet. Data entered afterward probably under-reports deliveries that ended in a fight.

**Below target:** observed use is about 8 of 10. **Next move:** 5 live cycles with the real encargada by March 2027 (§8).

## 3. One user journey (the walkthrough)

The encargada, with synthetic data (Week 16 check 9.2, 12 invented households):

1. Opens a collection: MXN 1,800 + MXN 10 Pipa Clara, split in equal shares.
2. Marks 11 of 12 shares as received. The group message says "11 de 12", never who.
3. The water is running out: "Pedir de todos modos" → "Tú pones lo que falta: $151. Te debe 1 casa. Solo tú ves quién."
4. Registers the pipa and measures before and after, with the pipero present.
5. Verdict with its margin. "Registrar desacuerdo" saves anyone's version (the pipero's included) next to it.
6. Marks the missing household as paid when it pays her → "12 de 12".
7. Sends the WhatsApp summary: liters, verdict, what each household pays, how many paid.

**Built screens, not a mockup** (synthetic data, Week 16 check 9.2). No new screens this week, so the real app replaces the mockup:

![Step 3: "Pedir de todos modos" confirmation. The group text at the bottom is the Week 16 bug that was fixed later (`bab9e92`).](content/evidence/w16-f1-2-confirm.png){width=85%}

![Step 5: the verdict with its margin.](content/evidence/w16-f1-5-pipa-verdict.png){width=85%}

![Step 6: "Te deben", visible only to the encargada.](content/evidence/w16-f1-7-te-deben.png){width=85%}

## 4. Decisions I changed or defended this week

From the Week 17 Adversary session (full conversation attached to Brain):

| Before | Now | Why |
|---|---|---|
| The app "stops" the encargada paying out of her pocket | Clear accounts of who owes, without showing names in the app | One real event of about MXN 130 in 4 months can't support "stops" |
| A money tool | A conflict tool first | The fights happen more often than the losses |
| Worst measurement case 153 L | I defend about 60 L of spread; the app keeps 150 L (two readings) or 300 L (one reading) as a buffer | Both readings share the same bias, which cancels when the app subtracts |
| (Proposed in the session) the pipero or company sends me the MXN 10 | The encargada sends it, monthly, from inside each household's share | My income must never depend on the person a reading might flag |
| "Proof of liters" | A shared reading the group can argue from | Some real readings fell outside the margin |

**Defended:** a law that stops utilities cutting water for non-payment doesn't apply to neighbors buying a private pipa together. No AI, on purpose: a person records what the photo shows, with both sides present.

**Corrections to my own Week 17 brief:** I said the pipa can't be ordered before 100%. It can: "Pedir de todos modos" has been live since Week 16. I said deletion isn't built. Deletion on request exists (`/privacidad`). The pipero history after 3 flags in 5 deliveries and sending complaints to the company are **design only, not built**. What is built is "Registrar desacuerdo".

## 5. Pricing, channel and hardening (reused)

- **Pricing (Week 14):** MXN 10 per pipa per group, inside the shares; businesses MXN 20 per pipa, test price. MXN 0 collected.
- **Channel (Weeks 13 and 15):** WhatsApp, through the encargada. A1 invitation message (`content/A1/final-v2.md`). The capture loop: the "Avísame" opt-in on `/` stores a contact only with consent.
- **Hardening (Week 16):** "Pedir de todos modos", a daily keep-alive, RLS check `w16-rls-test.sql` (7 rows visible, PASA), known-volume test, Test It and the persona pass. Details in `PACKET-16.md`.

## 6. Transfer: my creative process for a different audience

**Audience:** a small business that buys its own private pipa (the fonda). **Piece:** a WhatsApp message inviting the owner to try measuring his next pipa.
**How it ran:** the same six roles as Week 15 (Research → Writing → Visual → Claim check → Style review → Revision), but in one conversation with Claude on 2026-12-04, not six separate chats. That's a change I made for time, and it weakens the independence between roles.

**01 · Research (findings):**

1. The fonda said measuring would help him know how much water he has and check what's delivered. A, n=1.
2. He once saw his cistern about 25% low, judging by eye. A, n=1. *May NOT* be stated as an average or as "piperos deliver less".
3. He agreed to MXN 20 per pipa as a test price and hasn't paid. A, n=1.
4. He pays alone, so there's no split, no 100% rule and no list of who owes. C.
5. My manual measurement spread is about 0.8 cm in a bucket test. M, n=1, not a cistern.

**02 · Writing (draft):** "Buenas. ¿Le ha tocado dudar si la pipa le dejó lo que pagó? Las pipas le entregan hasta 25% menos. Con Pipa Clara mide su cisterna antes y después, con el pipero presente, y le queda el registro con foto y hora. Precio de prueba: $20 por pipa. Véalo: www.pipa-clara.site/demo"

**03 · Visual:** a screenshot of the `/demo` measuring step and verdict with "DATOS DE EJEMPLO" visible. Cut the collection list: a business doesn't split.

**04 · Claim check:**

- "Las pipas le entregan hasta 25% menos": **FAIL**. It's on the NEVER list and turns one estimate by eye into a general claim against piperos. Delete it.
- "mide... con el pipero presente... registro con foto y hora": PASS, built.
- "$20 por pipa, precio de prueba": PASS, decided.
- `/demo` link: **PASS with a risk**. The demo starts with a group collection, which isn't his flow.

**05 · Style review:** use *usted*, because he's a business owner, not a neighbor. One link. No urgency.

**06 · Revision (final):** "Buenas. ¿Le ha tocado dudar si la pipa le dejó lo que pagó? Con Pipa Clara usted mide su cisterna antes y después, con el pipero presente, y le queda el registro con foto y hora. No acusa a nadie: es evidencia. Precio de prueba: $20 por pipa. Véalo (datos de ejemplo): www.pipa-clara.site/demo"

| | |
|---|---|
| **What carried over** | The six roles and their order; the claims register with NEVER on "piperos deliver less"; measuring before and after with the pipero present; the margin; "evidence, not verdict"; the app never holds money |
| **What I changed** | *Usted* instead of *tú*; no split, no 100% rule, no "who owes"; MXN 20 instead of MXN 10; the value is precision, not clear accounts; one chat instead of six |
| **What still needed my judgment** | Whether the fonda is a user or only a test payer (still open); whether 150 L is a fair margin when a business pays per liter; keeping the pipero protected even when a business is the buyer; sending a group demo to a single buyer |

**What transfers:** the process, not the rules. Every rule in Pipa Clara came from a real person. A new audience means asking that person again.

## 7. Shadow clause (final, Week 17)

**Harm:** a reading inside my error accuses an innocent pipero; data is used against the weakest party; a family that owes is exposed in front of its neighbors; debt records and cistern photos (which show homes) are kept without limits.
**Design decisions:** the margin comes from measured error, never a fixed number. Readings inside it never leave the buyer's record. "Registrar desacuerdo" saves anyone's version, the pipero's included, next to the verdict. There's no public rating of piperos. The group sees counts, never names; "Te deben" is visible only to the encargada; the app never decides, she does, including ordering before 100%. The MXN 10 is inside each household's share and sent by the encargada, **never by the pipero**. Deletion on request exists; all records are deleted when the pilot ends.
**Not prevented:** all power sits with the encargada; a wrongly suspected family can't prove payment in the app; a pipero may stop coming (alternatives assumed, not verified); measuring in front of the pipero may make users quit (simulated persona Rosa).

## 8. Next test, and what would change my mind

- **Claim:** if, in the first 5 live cycles by March 2027, disputes appear in 3 or more, or the encargada stops after 2 cycles, I narrow Pipa Clara to measurement and drop the payment accounts.
- **Measurement:** if the encargada's real-cistern spread by February 2027 is above 150 L, I raise the margin. Above 300 L (3% of a pipa), I stop recommending manual measurement.
- **Business:** if 3 of the first 5 groups refuse the MXN 10 by March 2027, I charge only businesses.

## 9. V2 roadmap: three builds tied to a need

1. **Each family sees its own payment** (a receipt only for them). Need: a family wrongly suspected can't prove it paid (Week 17 harm 1).
2. **A "measure only" role** that sees no names. Need: when the encargada can't be at the delivery, whoever measures shouldn't see who owes (Week 17).
3. **One rounded share for everyone, plus "ya recuperaste tus $151".** Need: "$150 o $151" confuses cash collection, and she wants to know when she got her money back (persona Rosa, Week 16, S).

## 10. Security floor (unchanged, checked 2026-12-04)

No secrets in the repo (only `.env.example`); `CRON_SECRET` and Supabase keys live in Vercel. RLS on every `pc_` table (Week 16 check). Server-side validation with type and length limits (`lib/validation.ts`). `/demo` and `/actividad` use only example or aggregate numbers, with no names.
