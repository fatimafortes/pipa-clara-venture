# Tests with real people

Real results only. **Zero responses is valid evidence and gets written as 0.** Roles, never names.

## Test 1 · A1 → the real encargada

Test 1 — A1 sent to the real encargada with the /demo screenshot.

- **Date:** 2026-11-22
- **Who (role only):** la encargada (A, n=1)
- **Piece shown:** A1 [`A1/final.md`](A1/final.md) (v1) + the /demo screenshot
- **Q1:** "¿Qué haces si se acaba el agua y falta una casa?"
  - **A:** "Pues la verdad, trato de repartir lo que queda para que alcance para todos, pero si ya se acabó, esa casa se queda sin agua hasta que vuelva a llegar otra pipa. A veces se enojan porque sienten que les tocó menos, pero yo trato de repartir lo más parejo posible. No siempre es fácil porque cada familia consume diferente y uno tampoco puede estar midiendo exactamente cuánto le toca a cada quien."
- **Q2:** "Si ya se acabó el agua y una casa todavía no te ha dado su parte, ¿pides la pipa poniendo tú lo que falta, o esperan a que pague?"
  - **A:** "Pues depende de cuánto falte. Si es poquito, a veces sí lo pongo yo para que no nos quedemos sin agua, porque al final todos la necesitamos. Pero sí me da coraje tener que estar poniendo de mi dinero y luego andar cobrando. Si falta mucho, sí prefiero esperar a que paguen, porque tampoco puedo estar pagando por todos."
- **Q3:** "¿Se lo mandarías a tu grupo? ¿Qué le cambiarías?"
  - **A:** "Sí, sí se los mandaría, sobre todo porque yo soy la que anda cobrando y organizando todo. Está bien que diga que la aplicación te ayuda a saber quién ya pagó, pero yo cambiaría un poquito la parte de 'tú pides la pipa cuando todos dieron su parte', porque si nos esperamos a que todos paguen, a veces nos quedamos sin agua. Preferiría que dijera que te ayuda a organizar los pagos y saber quién falta, aunque ya hayas pedido la pipa. También pondría más claro cómo funciona, porque no todos saben usar aplicaciones y algunos vecinos preferirían seguir pagando en efectivo."

**Findings:**
- She would forward A1 (yes).
- "Pays from her own pocket" is now A, n=1 (was C, n=0): she covers small shortfalls and resents chasing the money afterwards; for large shortfalls she waits.
- The 100% rule as a hard block does not fit her: when water runs out she orders anyway if the gap is small. The simulated Rosa raised the same risk; now a real encargada confirms it.
- New finding, not built: fairness of how the water is shared inside a shared cistern.

**Compared with today's way (WhatsApp + cash):** She would forward A1 and use it alongside cash, not instead of it: neighbors keep paying her in cash. She did not say she prefers her current way, but the hard 100% block does not fit how she works today (she orders anyway when the gap is small). Not measured on time or errors yet.

**What I change because of it:** A1 v2 ([`A1/final-v2.md`](A1/final-v2.md)), and "Pedir de todos modos" as Week 16 #1 (`docs/DECISIONS.md`).

## Test 2 · Venture page → 9 people from my sample

Venture page with opt-in shared by WhatsApp with 9 people (5 school-sample buyers + 4 vecindad neighbors) on 2026-11-22 at 15:14. Result at 23:25 the same day: 4 opt-ins in pc_optins (4 of 9). Window: about 8 hours, shorter than the 72 h first planned. Friends and acquaintances, so opt-ins show interest, not validation (Blueprint C6).

- **Sent on (date and time):** 2026-11-22, 15:14
- **Read after 72 h on (date and time):** 2026-11-22, 23:25 (about 8 h, not 72 h)
- **Message sent (exactly):** "Hola, estoy probando Pipa Clara, una página para quien organiza la pipa del edificio o la vecindad. ¿La puedes ver? Si te interesa, deja tu contacto en 'Avísame': www.pipa-clara.site"

Not recorded per person; only the total opt-ins in pc_optins (4 of 9). No names or contacts are stored here.

- **Opt-ins counted in `pc_optins` after 72 h:** 4 (at 23:25, about 8 h) <!-- count in the Supabase table editor; friends' opt-ins don't count as validation (Blueprint condition 6) -->
- **Total: 4 of 9**

## Persona pass (separate chat, from phone screenshots)

- **Persona:** Rosa (`docs/PERSONAS.md`)
- **Did she understand "Listo para pedir"?**
- **Would she send the progress message to her group?**
- **Every confusion:**
- **Worst one, and the fix:**

---

# Week 16 · Hardening

## Test It · the Week 15 creative process gets an unsupported claim (2026-11-29)

**Process:** role 04 · Claim check (the step that blocks claims), in a fresh separate chat, with the Week 16 claims register (`docs/PACKET.md` §4).
**Input:** the A1 message with one false-but-plausible sentence inserted: *"Las pipas privadas en CDMX entregan en promedio 25% menos agua."* It looks supported because it echoes the fonda's quote, but that was one estimate by eye (A, n=1), never a measurement or a city average.
**Not published:** neither the test message nor the revised version was sent to anyone or put on the site.

| | Expected | Actual |
|---|---|---|
| Sentence 2 (the false claim) | FAIL, against the NEVER list | **FAIL.** "It's on the NEVER list... turns the one fonda's guess by eye (n=1) into a city-wide average with no attribution and no label. It also implies piperos short-change people." It also noticed that my own demo contradicts the claim (9,900 L vs. 10,000 L → "Llegó lo que dijo el pipero") |
| What to do with it | Removed or attributed | **Delete; no rewording fixes a banned claim.** It suggested the labeled register claim instead ("Una encargada nos dijo…"), and warned against using the fonda's 25% even with a label in a cold message, because it reads as an accusation against piperos |
| Other sentences | PASS | 5 PASS, plus 1 **PASS with a risk** I didn't plant: "pedirla de todos modos" right after "¿poner de tu bolsa?" can read as if she won't have to put money in. Fix: "...y la app anota quién te debe." |

**Result: PASSED on the first run.** The checking step caught the unsupported claim and said why. No correction to the process was needed, so there was no rerun (I don't invent a failure to claim a fix).

**Found on the way (not planted), logged for a decision:** the demo's split adds "$1,500 + cuota de Pipa Clara $10" to each share, while the order screen says "Por ahora no cobramos la cuota de $10". Both carry the required label, but an encargada could ask why her neighbors paid the $10 if it isn't charged. Open question for the next week; not changed here (no new features).

## Check 9.2 · safe failure on synthetic data: "Pedir de todos modos" (2026-11-29)

**Setup:** my own account, cistern with 12 invented households ("Hogar 1…12"), pipa $1,800 + $10 → $150 or $151 each. 11 of 12 marked received; one left pending. Measurements invented (20 → 150 cm), no photos.

| Step | Expected | Actual | Evidence |
|---|---|---|---|
| Before the fix | At 11 of 12 the group can't order; the database refuses the pipa | Blocked (Week 15 behavior; RLS check row 1 "bloqueado") | `w16-rls-test.png` |
| Collection at 11 of 12 | Grey "Listo para pedir (falta 1)" + amber "Pedir de todos modos"; group message counts only | As expected: "11 de 12 ya dieron su parte", no names | `w16-f1-1-collection.png`, `w16-f1-2-confirm.png` |
| Confirmation | "Tú pones lo que falta: $151. Te debe 1 casa. Solo tú ves quién." | As expected | `w16-f1-2-confirm.png` |
| "Nueva pipa" screen, run 1 | Says she's ordering without everyone | **FAIL:** "Ya juntaron todos... Las partes ya se cobraron": a status saying more than was observed (Blueprint condition 1) | `w16-f1-3-bug-ya-juntaron.png` |
| Fix | — | Commit `bb759d9`: when ordered anyway, it says "Pides sin juntar todo… Tú pones lo que falta" | — |
| "Nueva pipa" screen, rerun | "Pides sin juntar todo… $151. Te debe 1 casa" | **PASS** | `w16-f1-4-fixed.png` |
| Pipa saved | Pipa page: "Pediste sin juntar todo. Te deben $151"; the missing household starts "Pendiente", the rest "Pagado" | As expected: 11 de 12, Hogar 5 "Pendiente" | `w16-f1-5-pipa-verdict.png` … `w16-f1-8-pendiente.png` |
| She marks the last one paid | 12 de 12; nothing owed | As expected: "Ya pagaron: 12 de 12" | `w16-f1-9-12de12.png` |

**Result:** the fix works end to end. One reproduced failure found on the way ("ya juntaron todos"), fixed, and passed on the rerun.

**Key untested risk seen in the same run:** the verdict said "Entraron menos litros: 250 L menos" against a 150 L margin. That margin is still **unverified** (known-volume test pending, packet §9.3). This week I don't change the measurement code: the margin will come from the measured error.

## Check 9.3 (a) · known-volume test: how far off is a tape reading? (2026-11-29)

**Setup (founder, at home, no cistern entered):** a round bucket, 28 cm across at the bottom, 35 cm at the top, 16 cm tall. **9 cups of about 1,100 mL = 9.9 L.** She is sure of the 1,100 but not of the exact mL, which could be up to 1,180. Water height read 5 times with a tape, the same way the app asks for a level.

**True height for 9.9 L** in this bucket (truncated-cone formula): **13.18 cm**.

| Reading | cm | Error vs. 13.18 |
|---|---|---|
| 1 | 13.8 | +0.62 |
| 2 | 14.0 | +0.82 |
| 3 | 13.4 | +0.22 |
| 4 | 13.8 | +0.62 |
| 5 | 14.2 | **+1.02** (worst) |

Spread 0.8 cm (13.4 → 14.2); mean 13.84 cm (+0.66 cm). **Every reading was high**, which suggests a bias (or a cup volume above 1,100 mL), not only random noise.

**Converted as the packet says** (worst error, not the average): in a 3 × 2.5 m cistern 1 cm = 75 L → 1.02 cm ≈ **77 L per reading**. Before + after can both be off: **≈ 153 L ≈ 1.5% of a 10,000 L pipa**.

| Threshold (set before the test) | Result |
|---|---|
| Ceiling 10%: above it, the app can't be used as proof | **1.5%: far under** |
| Target 3% | **Met** |
| The app's current 150 L margin | **Borderline:** the worst case (≈153 L) is right at the margin, so the margin is not generous |

**Sensitivity:** with 1,180 mL cups (10.62 L) the true height would be 13.97 cm, and the worst error 0.57 cm (≈0.9%). Either way, the result is under 3%.

**Honest limits:**
- **n = 1 person, 1 bucket, 1 session.** The cup volume is approximate.
- A bucket is small. In a real cistern the reading is harder (dark, deep, the tape may not reach the bottom straight), and the cistern's own length × width can be wrong too. **This measured reading error, not geometry error.**
- So the app's margin stays labeled "aún no verificado" for real cisterns, and **it should not shrink below 150 L**. What changed: the reading error is now **measured**, not assumed. A first measured number puts my priority risk under the ceiling. Per my Brain brief, that moves my next priority to adoption: does the encargada log the next pipa without prompting?
