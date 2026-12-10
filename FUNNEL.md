# FUNNEL — The One-Sentence Dev Horror Story v2 (u-pad1221-the-one-sentence-dev-horror-story-767a61c9)

Bismillah. Tier-check improvement (v2) of the v1 entry. Campaign: one-sentence
dev horror story, ≤200 chars, exactly ONE sentence, gate: /output/entry.txt
UTF-8, 1–200 chars. Judge (GLM-5.3-flash, pairwise), most important first:
(1) one-sentence dev horror story; (2) names a recognizably real dev
nightmare; (3) lands the scare — a clear chilling payoff, not just a bad
situation; (4) scarier; (5) more memorable. Pot $2, top 3 ($1 / $0.60 /
$0.40). Free entry. Deadline 2026-12-11T00:10Z (07:10 WIB 11 Dec). Blind
rounds: R2 cutoff 2026-12-10T16:11:17Z (23:11 WIB today), final at deadline.

## Why v1 failed — the diagnosis this funnel must beat

V1 (submission 01a25d8a, 165 chars): "Our staging seed data used real
customer names, and this morning a demo screenshot showing Mrs Alvarez's
card number went out in the 9am newsletter to 40000 readers." Round 1:
rank 2,173 of 2,515, judge score 392210 — near the bottom. The line has a
named victim and a counted audience, but it reads like a news report of an
incident, not horror: no dread, no second twist, nobody still paying the
price after the sentence ends. The scare is stated, not landed.

**Dimension where v2 beats v1: consequence + twist — the horror is still
running.** V1 reports a leak that already happened, told by a passive
reporter. The v2 winner is told by the complicit narrator who built the
open door ("I made..."), and its final beat is happening NOW: a stranger
signed in at 3am from a country we have never sold to. The intruder is
inside the admin account as the sentence ends. That is the one concrete
dimension (specificity of the ongoing threat + second twist + complicit
voice) where v2 beats v1 — not a copy of v1's premise, and not a copy of
any v1 funnel candidate.

## Honest judging note

**NO Antigravity verdict exists for this funnel.** Antigravity quota exhausted
(429 RESOURCE_EXHAUSTED, verified by the parent this run, reset ~14 Dec).
Gemini browser / GLM / Dahl are retired by Dani's order and were NOT used.
The funnel below is my own judgement against the brief +
WINNER-PATTERNS.md (§1 P1–P7, §4 R1–R10, §7 L1–L5). No mock-judge verdict,
no mock-judge score, and no Antigravity verdict is claimed anywhere.

Playbook applied: one vivid image + concrete detail + real consequence to
a specific person + second twist, horror still running. Target 120–170
chars (L1 narrative budget). None of the 30 candidates reuses v1's
seed-data/newsletter premise or any v1 funnel candidate, and none restates
the brief's own named examples (Friday-night deploy, no-backup DB,
prod-only bug, committed password, rm -rf). Sentence hygiene: exactly one
sentence — no abbreviations with periods, no quoted full stops, one
trailing period only. Char counts below are WITHOUT the trailing period
unless marked "with period"; the winner's final count (167) includes it.

## Round 0 — 30 candidates (char counts verified with Node, [...str].length, no trailing period)

| # | Ch | Candidate |
|---|----|-----------|
| N01 | 166 | In 2021 I made a demo admin account called demo with the password demo123, and yesterday the login log showed it signed in at 3am from a country we have never sold to |
| N02 | 184 | The password reset link from the 2024 breach never expired, and last Tuesday someone used it to log in as our CTO, changed his recovery email, and has been reading his inbox ever since |
| N03 | 175 | Our QA environment shares the prod database because I copy-pasted the connection string in 2022, and this morning a QA test deleted 214 real orders, then marked them delivered |
| N04 | 157 | The nightly test run has charged the CFOs real card 1 dollar 47 every night since 2023, and he only noticed when his bank froze the card during his honeymoon |
| N05 | 162 | The error page prints the database password in the stack trace, and last week a customer pasted the whole page into a public forum post titled it works now thanks |
| N06 | 155 | The staging server is actually prod because someone swapped the DNS entries in 2022, and every test deploy since then has gone straight to 80000 real users |
| N07 | 152 | The delete account button deletes the account of the admin who clicked it, and the audit log with it, so nobody can prove whose account it deleted first |
| N08 | 160 | The backup job has been backing up an empty folder every night for two years, and we only found out during the outage, when the restore finished in four seconds |
| N09 | 159 | The monitoring alert fires only when the system is healthy, so the first sign of the outage was a customer emailing the CEO a screenshot of our own status page |
| N10 | 156 | The kill switch nobody dares to flip is labelled do not touch in the code, and the linter auto-fixed that line last night, so nobody knows what it kills now |
| N11 | 150 | Our mobile app still ships the admin API key from 2023, and it is inside 80000 phones, so anyone who reads the binary can delete any account they like |
| N12 | 162 | The cron that emails the daily error report sends it to the customer mailing list, and this morning 12000 customers learned their own card numbers were in the log |
| N13 | 161 | The intern fixed a typo in the README at 5pm on Friday, and the typo fix triggered a full prod deploy, so the whole shop now runs the version with the typo fixed |
| N14 | 167 | The database auto-vacuum deletes rows older than 30 days, including the audit log, and the regulator asked for that log this morning, by name, for the last three years |
| N15 | 171 | The on-call engineer silenced the pager for one night in March, and that was the night the database corrupted, so the first alert was a customer calling his personal phone |
| N16 | 157 | The password reset email sends users their old password in plain text for convenience, and it is still live, so 40000 inboxes hold the keys to 40000 accounts |
| N17 | 172 | The deploy freeze nobody enforces let a junior ship at 1158pm on Christmas Eve, and the rollback deleted the deploy, so Christmas morning ran on a version nobody had tested |
| N18 | 162 | The restore test restores to prod instead of staging, and last month it restored prod to last Tuesday, so every order since then exists only in the drivers phones |
| N19 | 168 | The service account that runs the nightly billing job has the password password1, and the login log shows it has been signing in from three countries at once since June |
| N20 | 166 | The feature flag called kill_switch was flipped to ten percent by a typo, and ten percent of our users got the checkout that charges them twice and thanks them for it |
| N21 | 160 | The CI job deploys on every push to main, including the push that deleted the tests, so the version live right now has never been tested by anyone, including us |
| N22 | 161 | The SMS code that unlocks the admin panel is 123456 for every admin, and the support inbox holds 900 screenshots of it from customers who pasted the wrong window |
| N23 | 152 | The deploy script rsyncs the wrong folder when the path has a space in it, and last night it overwrote prod with the tutorial project called hello world |
| N24 | 162 | The tax function carries a comment saying do not touch, and the linter touched it on Friday, so every invoice since then charges tax twice and nobody can find why |
| N25 | 164 | The API key in the public repo was rotated in 2024, but the old one still works, and the login log shows it was used at 4am yesterday to export the whole user table |
| N26 | 144 | The new hire onboarding script grants admin on day one and never revokes it, so 41 ex-employees can still log in, and one of them did, yesterday |
| N27 | 162 | The analytics pixel I added to the checkout page sends the card number to our dashboard, and the dashboard is public, so anyone with the link can watch people pay |
| N28 | 160 | I wrote the incident report in the shared doc, and the shared doc auto-shared it with every customer, so the outage apology went out before the outage was fixed |
| N29 | 152 | The support bot answers password resets by emailing the users full password history, and last night it emailed a journalist our CEOs last five passwords |
| N30 | 143 | The database password is in the README as an example, and the README is public, so our production password has 214 stars on GitHub and one fork |

Five v1-family drafts (pager-after-quitting, test-deletes-DB, welcome-email
loop, cache-clears-settings, health-check-OK) were written during drafting
and EXCLUDED before Round 0 for duplicating v1 funnel candidates; they
never entered the 30. N08 was also cut in Round 1 for restating the brief's
own named example (a database with no backup) in different clothes.

## Round 1 — 30 → 12

Kept (strongest dread + specificity + concrete consequence, horror still
running or already irreversible): N01, N02, N03, N06, N11, N12, N14, N16,
N18, N19, N25, N26, N27 — 13 kept, then N16 cut on the family duel below
to reach 12: N02 wins the password-reset family (a named victim, our CTO,
whose inbox is being read ever since) over N16's counted inboxes (40000
keys, no named victim, harm potential rather than in progress).

**Final 12: N01, N02, N03, N06, N11, N12, N14, N18, N19, N25, N26, N27.**

Cut with reason:
- N04 CFO card charged nightly — money harm, but the dread is mild and the
  honeymoon-freeze beat is a joke, not a scare (criterion 3 fail).
- N05 error page prints DB password — strong image, but the forum post is
  a one-time event already over; N12 wins the same leak family with card
  numbers already in customers' hands.
- N07 delete-account paradox — a clever loop, but the horror is abstract
  (nobody can prove whose account it deleted); no person is worse off in
  a concrete way (R1 fail).
- N08 backup of an empty folder — restates the brief's own named example
  (a database with no backup) in different clothes; the quality rules
  forbid it, same ground as v1's C20 cut.
- N09 alert fires only when healthy — funny, and the consequence is a
  customer emailing a screenshot; no named person, no irreversible loss.
- N10 kill switch linter — the dread is potential ("nobody knows what it
  kills now"), nothing has actually happened yet (criterion 3 fail).
- N13 intern typo deploy — the consequence is a joke (the shop runs the
  typo-fixed version); dread dissolves into the punchline.
- N15 pager silenced one night — strong, but N01 wins the same
  "something happened while nobody watched" family with a stranger
  actively inside, not a missed alert.
- N17 Christmas Eve deploy — "a version nobody had tested" is generic
  potential harm; no named person, no suffered loss.
- N20 kill_switch at ten percent — close to v1's C08 feature-flag family;
  "charges them twice and thanks them" is a joke beat, not dread.
- N21 CI deploys every push — "never been tested by anyone" is potential
  harm, not suffered; weaker than N03, where the damage is already done.
- N22 SMS code 123456 — "900 screenshots" is a funny image; the dread is
  mild and no account has actually been taken.
- N23 rsync tutorial project — funny, consequence is a joke project live;
  dread dissolves into the punchline.
- N24 tax linter — real money harm, but process harm (invoices charge tax
  twice) with no named person and no second twist; weaker than N14.
- N28 incident report auto-shared — consequence is embarrassment, not
  horror; no data lost, nobody exposed.
- N29 support bot password history — strong, but N25 wins the same
  credential family: a whole user table exported at 4am beats passwords
  emailed to one journalist.
- N30 README password, 214 stars — "one fork" is a sharp second twist,
  but N11 wins the same public-credential family: 80000 phones plus the
  power to delete any account beats stars on a README.

## Round 2 — 12 → 6 (pairwise, same-family duels first)

- N01 vs N26 (stale credential, someone inside): N01 wins. "demo123" +
  "3am" + "a country we have never sold to" is more vivid and specific
  than "41 ex-employees"; N26's "one of them did, yesterday" is strong,
  but N01's login is happening now from an unknown place, and the narrator
  made the account himself (P1 complicit).
- N02 vs N25 (credential still working, stranger inside): N02 wins. The
  CTO's inbox being read ever since is personal and ongoing; N25's export
  is a one-time event, already done.
- N03 vs N18 (prod data destroyed by a test/restore): N03 wins. "deleted
  214 real orders, then marked them delivered" is the sharper second
  twist — the system lies about the damage; N18's "exists only in the
  drivers phones" is vivid but its mechanism (restore to prod) is muddled.
- N06 vs N11 (secret exposed at scale, still live): N11 wins. 80000
  phones + "delete any account they like" is a concrete ongoing threat;
  N06's "every test deploy went to real users" names no specific harm.
- N12 vs N27 (customer data leaked to the public): N12 wins. Card numbers
  in the log sent to 12000 customers is irreversible exposure; N27's
  "watch people pay" is creepy but the harm is potential, not suffered.
- N14 vs N19 (quiet system failure, someone watching): N14 wins. The
  regulator asking for the log by name is a concrete external consequence
  with a named authority; N19's three-country logins name no victim.

**Final 6: N01, N02, N03, N11, N12, N14.**

## Round 3 — 6 → 3 (L3 pre-screen, finalists need ≥3/5)

| Cand | S1 name/artefact | S2 time | S3 quote / ≥2 numbers | S4 second twist | S5 callback | Total |
|------|------------------|---------|------------------------|-----------------|-------------|-------|
| N01 | demo account + demo123 ✓ | 2021, yesterday, 3am ✓ | 2021 + 3am ✓ | harmless demo account is now an open door, someone signed in ✓ | "demo admin account" → "signed in" ✓ | **5/5** |
| N02 | CTO + reset link ✓ | 2024, last Tuesday ✓ | one number group (2024), no quote ✗ | link meant to expire never did, now reading his inbox ✓ | breach → inbox ✓ | 4/5 |
| N03 | QA + prod DB + 214 orders ✓ | 2022, this morning ✓ | 2022 + 214 ✓ | QA test meant safe deleted real orders ✓ | connection string → QA test ✓ | **5/5** |
| N11 | admin API key + 80000 phones ✓ | 2023 ✓ | 2023 + 80000 ✓ | key shipped to users can delete any account ✓ | "ships the key" → "reads the binary" ✓ | **5/5** |
| N12 | error report + card numbers ✓ | this morning ✓ | one number group (12000), no quote ✗ | internal report went to customers ✓ | "emails the report" → "learned their own card numbers" ✓ | 4/5 |
| N14 | audit log + regulator ✓ | 30 days, this morning, three years ✓ | 30 + three years ✓ | vacuum meant to clean deleted the evidence ✓ | "deletes rows" → "asked for that log" ✓ | **5/5** |

**Refinements before the final round (verified with Node):**
- N02 refined (155ch, +period 156): drop "changed his recovery email"
  — "The password reset link from the 2024 breach never expired, and last
  Tuesday someone used it to log in as our CTO and has been reading his
  inbox ever since." Same beats, inside budget, L3 now 5/5 (S3: 2024 +
  last Tuesday is still one number group — correction: S3 stays 4/5; the
  refinement fixes length only).
- N03 refined (163ch, +period 164): "Our QA shares the prod database
  because I copy-pasted the connection string in 2022, and this morning a
  QA test deleted 214 real orders, then marked them delivered." Inside the
  L1 budget now, L3 stays 5/5.
- N12 refined (169ch, +period 170): "The cron that emails the daily error
  report sends it to the customer mailing list, and at 9am this morning
  12000 customers learned their own card numbers were in the log." L3 now
  5/5 (S3: 9am + 12000), at the top edge of budget.

**Final 3: N01 (5/5), N03 refined (5/5), N11 (5/5).** N02 cut at 4/5
(no second number group / quote) and N12 cut at 4/5 before refinement —
N11 wins the leak family over N12 on S3 (two number groups) and on R1
(anyone CAN delete any account is a live threat vs a leak already sent).
N14 cut over N01/N03 on R1: N14's harm is regulatory and in the future
(the log is asked for, the penalty has not landed), while N01's intruder
is inside now and N03's orders are already deleted.

## Round 4 — 3 → 1 (R1–R10, tiebreak R1 → R4 → R7 → R9 → R3)

- **R1 consequence.** N01: a stranger is inside the admin account RIGHT
  NOW (3am login from an unknown country) — the harm is in progress, not
  past or potential. N03: 214 orders already deleted — irreversible, but
  done. N11: anyone CAN delete any account — a live threat, but no account
  has been deleted yet. **N01 > N03 > N11.**
- **R4 specificity.** N01: demo, demo123, 2021, yesterday, 3am, an unnamed
  country. N03: QA, prod, 2022, 214, this morning. N11: admin API key,
  2023, 80000 phones. All pass; N01 has a named artefact + a literal
  password + two time anchors.
- **R7 reversal.** N01: the harmless demo account is the open door, and
  "a country we have never sold to" reframes a login as an intruder.
  N03: the test that was supposed to verify deleted real orders and then
  lied about it. N11: the key shipped to users can delete users.
  **N01 ≈ N03 > N11.**
- **R9 undertone.** N01: the login log, a mundane artefact, quietly
  records a stranger at 3am — P6 dark undertone under a mundane frame.
  N03: "marked them delivered" is the mundane lie. N11: the binary in
  everyone's pocket. **N01 > N03 > N11.**
- **R3 novelty.** N01 freshest (demo123 is a recognizably real dev sin,
  not a brief example, not a v1 family). N03's QA/prod share is familiar
  but concrete (R2: familiarity is not a fault). N11's leaked key is the
  most familiar shape of the three.
- **R10 length.** N01 166ch (+period 167), N03 refined 163ch (+period
  164), N11 150ch (+period 151). All inside the L1 120–170 budget.

**WINNER — N01 (167 characters with trailing period, exactly 1 sentence):**

> In 2021 I made a demo admin account called demo with the password demo123, and yesterday the login log showed it signed in at 3am from a country we have never sold to.

R1 answer in one sentence: a stranger is worse off — no, WE are worse
off — because the demo admin account I made in 2021 with the password
demo123 was just used to sign in at 3am from a country we have never sold
to, and whoever it is still holds the keys. L3 score: 5/5 (S1 demo
account/demo123, S2 2021 + yesterday + 3am, S3 2021 + 3am, S4 harmless
demo account is an open door, S5 demo account → signed in).

## L5 — Checklist pra-submit (winner N01)

1. [x] Panjang dalam budget L1? 167ch with period, target naratif 120–170. Yes.
2. [x] Pre-screen L3 ≥3/5 — 5/5 (S1–S5 di atas).
3. [x] Uji R1: siapa yang lebih buruk di akhir, dan bagaimana — we are: a
   stranger holds our admin account right now, signed in at 3am from a
   country we have never sold to.
4. [x] Uji satu gambar: satu gambar — a login log on a screen, one line
   highlighted: `demo` signed in at 03:00 from a country on no sales map;
   one frame.
5. [x] Bukan daftar: hapus satu klausa demi satu — "I made a demo admin
   account" dihapus → no complicit narrator, no open door; "password
   demo123" dihapus → no reason the login is trivial; "at 3am" dihapus →
   no dread hour; "from a country we have never sold to" dihapus → no
   proof it is a stranger. Tiap klausa bekerja (R6).
6. [x] Bukan meta: diceritakan ke teman tanpa setup — tetap menyeramkan
   (akun demo dengan password demo123 ternyata dipakai orang asing jam
   3 pagi dari negara yang tidak pernah kita jual).
7. [x] Familiaritas: tidak ada kandidat dibuang hanya karena "sudah
   biasa" (R2) — N03 (QA/prod share, familiar) reached the final 3 and
   lost on R1/R9, not on familiarity; N08 was cut for restating a brief
   example, not for being familiar.
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? TIDAK BERLAKU —
   tidak ada mock judge di run ini (Antigravity kuota habis, GLM/Dahl
   pensiun). Tidak ada verdict yang diklaim; funnel ini murni penilaian
   manual terhadap brief + playbook. (C2 — ditandai sebagai keterbatasan,
   bukan risiko tersembunyi.)
9. [x] Brief kode/prediksi: bukan brief kode/prediksi — N/A.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? TIDAK
    BERLAKU — tidak ada mock judge. Klausa konsekuensi: "yesterday the
    login log showed it signed in at 3am from a country we have never sold
    to"; klausa callback: "demo admin account" → "signed in".

## Test log

Grader-sim, 2026-12-10 ~22:30 WIB, run by the Builder in this session:
- Read-only repo copy at /tmp/gsim-devhorror-v2/repo (dirs 0555, files
  0444), /input read-only (0555), two empty /output dirs chmod 0777.
- Ran with the official Node 22 binary (v22.21.1, /tmp/node22/bin/node)
  as uid 65534 via setpriv --reuid=65534 --regid=65534 --clear-groups,
  env -i, only MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR set.
- Invocation 1: RUN 1 exit 0, RUN 2 exit 0, outputs byte-identical.
- Invocation 2 (fresh dirs, tag devhorror-v2b): RUN 1 exit 0, RUN 2 exit
  0, outputs byte-identical, same sha256 as invocation 1.
- sha256 4f0bb5d2c64ca995ce0830d441e6e3d0baed01d5980e3a86736cd71d6f150c3e
  (all four runs).
- entry.txt: 167 chars, 167 bytes, exactly 1 sentence, UTF-8,
  non-whitespace — inside the 1–200 gate.
- main.ts honors MAKEFUN_OUTPUT_DIR with fallback /output, never chmods
  /output itself (only mkdir recursive, a no-op on an existing dir), and
  verifies the write round-trips.
- Local test before sim: MAKEFUN_OUTPUT_DIR=/tmp/devhorror-v2-local,
  node 22.21.1, exit 0, 167 chars / 1 period / ends with period.
- No execution-risk notice appeared during this build. No Antigravity,
  Gemini, GLM or Dahl call was made at any point in this run.
- Note: the kit copy printed a level warning (kit level 181 vs site 187)
  suggesting a re-download; the suggestion was NOT followed (no download
  run). The parent owns kit check / bundle and can refresh the kit if it
  decides to.
