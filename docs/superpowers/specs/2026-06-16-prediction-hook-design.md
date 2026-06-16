# Design — "El Reto": the prediction-as-entry ritual

**Date:** 2026-06-16
**Status:** Approved (design), pending spec review
**Topic:** A Veritasium-style scroll-storytelling physics prediction that every entrant must make
to enter IYPT Chile — recorded for the opening ceremony — turning the hook into the funnel's
turnstile and team-recruitment into a guaranteed growth loop.

---

## 1. Problem & leverage thesis

`iypt-app` is the recruitment funnel for IYPT Chile — the national qualifier that sends one
high-school team to the International Young Physicists' Tournament. It must drive **applications**
(conversion) and **spread** (reach).

The funnel has a structural quirk: **a single student cannot convert.** Applying requires a 3–5
person team *and* a teacher-guide. The old plan leaned on *voluntary* sharing to exploit this —
a hope that excited students would forward the site. Most won't.

**The mechanic instead makes a recorded prediction the mandatory turnstile to enter**, and makes
*inviting your team* — not "sharing" — the primary action. Because every team member must log
their own prediction, recruiting a team is the act of spreading the hook. Sharing stops being a
hope and becomes a structural byproduct of entry. And the orphan student (no team yet) is routed
to their **teacher**, a high-value network node who can sponsor or assemble a team — so every exit
either forms a team or seeds one.

There is currently **no analytics**; we instrument the new funnel so the next cycle is
data-driven.

## 2. Goals & success metrics

**Goals**
- Make a recorded physics prediction the required first step of entering (commitment device).
- Make *inviting your team* the engine of spread (guaranteed, not hoped-for).
- Turn the "no team" case into team-seeding via the teacher, plus a mailing-list capture.
- Create a ceremony payoff: reveal the predictions to the room.
- Replace "no data" with a measured funnel.

**Success metrics**
- Predictions recorded (total + per-team grouping).
- Invite-link sends and invite→prediction conversion.
- Teacher-forward rate from the "no team" path.
- `email_capture` (orphans) and applies completed.
- Reveal completion rate (predict → reveal).

## 3. The turnstile — "El Reto" (scroll storytelling)

The hero stays. Directly below it, a **scroll-driven storytelling sequence** (like the existing
problems scroll) walks the visitor through one phenomenon. A sticky visual animates while short
text beats advance on scroll. The narrative is **about the physics, not IYPT** — the IYPT turn is
held until *after* the payoff, so we hook with wonder before any ask.

**Hero phenomenon: the Falling Slinky (IYPT 2007).** Hold a slinky hanging from one end and let
go — the *bottom* stays frozen in mid-air until the whole coil collapses into it. Familiar object,
shocking answer, 1-D so it animates cleanly.

### Narrative beats
1. **Setup** — "Tienes un slinky colgando de tu mano."
2. **Tension** — "Lo sueltas. En el primer instante, ¿qué hace la parte de abajo?"
3. **Predice** *(required, recorded)* — three chips: `cae al tiro` / `cae más lento` /
   `se queda flotando`. The guess is **logged** (see §6); this is the entry ritual, not an
   optional toy.
4. **Revela** — slow-motion drop: the bottom hangs motionless. Guess marked right/wrong + one
   line of *why* (the tension wave hasn't reached the bottom yet).
5. **The IYPT turn** — only now: "Esto no estaba en tu libro. Es física real, todavía sin
   respuesta cerrada — y hay una competencia que se gana investigándola. Se llama IYPT."
6. **Entry fork** — the engine (see §4).

**Prediction is a hard prerequisite to apply.** The apply path is reached *through* the
prediction; there is no "skip to the form." v1 ships one phenomenon (Falling Slinky); rotating
puzzles, generated share images, and a 1v1 duel are deferred.

### Motion & accessibility
- Scroll progress drives the sticky animation (IntersectionObserver + scroll-progress value); no
  heavy scroll libraries unless needed.
- `prefers-reduced-motion`: tap-through fallback (buttons advance beats), no scroll-jacking.
- Mobile-first vertical thumb-scroll.

### Puzzle data shape
`data/reto.ts`: `slug`, ordered `beats[]` (text + visual state), `options[]` (label + `correct`),
`revealHeadline`, `revealWhy`, IYPT-turn copy.

## 4. The entry fork (the growth engine)

After the reveal + IYPT turn, every exit forms a team or seeds one:

- **Invita a tu equipo** *(primary)* — generates an **invite link** the student sends to
  classmates (WhatsApp / native share). The link (carrying a team code + UTMs, see §5) drops each
  teammate into the same story, where **they make and log their own prediction**. Recruiting the
  team *is* the spread. Once 3–5 have predicted, the team applies.
- **¿No tienes equipo todavía?** — a two-part seed:
  1. **Mailing-list capture** → Mailchimp (single opt-in, §6), so we can follow up.
  2. **Mándaselo a tu profe** — a teacher-forward with matchmaker framing ("profe, tengo ganas de
     competir, ¿me ayudas a armar equipo?"). The teacher can sponsor/assemble a team and connect
     other interested students — guaranteed follow-up + network expansion.
- **Inscribir equipo →** — opens the existing `TeamSubmissionModal` (apply), **reachable only
  after predicting**; records the team and its members' predictions (§6).

### Unlockable reward — the real experiment
The Veritasium link ([`youtube.com/watch?v=uiyMuHuCFo4`](https://www.youtube.com/watch?v=uiyMuHuCFo4),
"Does a Falling Slinky Defy Gravity?") is **locked until any fork action fires** (invite, teacher-
forward, email capture, or apply). Framing: "¿Quieres ver el experimento real en cámara lenta?
Invita a tu equipo o déjanos tu correo y lo desbloqueas." Converts an off-site link from a *leak*
into a *reward*. Unlock tracked client-side (`localStorage`), fires `reward_unlock`.

## 5. Invite / spread loop

- **Invite deep link:** `/?reto=falling-slinky&equipo=<code>` — opens the story at the start and
  carries a **team code** so teammates' predictions can be grouped (the code is generated client-
  side when the captain hits "Invita a tu equipo"; teammates arriving via the link inherit it and
  it pre-fills their prediction submission). No backend needed to group — the code travels in the
  link.
- **Two prefilled messages:** teammate-invite (the challenge + "súmate al equipo") and teacher-
  forward (the mentor invitation). Different copy.
- **Channels:** native share sheet (`navigator.share`) on mobile; WhatsApp prefilled + copy-link
  on desktop.
- **Attribution:** links carry UTMs (`utm_source=reto`, `utm_medium=invite|teacher`,
  `utm_content=<slug>`), persisted client-side and appended into the apply Google Form so applies
  trace back to invite vs teacher paths.

## 6. Data: predictions + mailing list (no new backend)

- **Predictions → Google Form.** A dedicated "Predicción" Google Form (same no-cors POST pattern
  as the existing apply form) records each individual prediction: name, school, **team code**,
  chosen guess, timestamp. The responses spreadsheet **is the ceremony dataset** — grouped by team
  code for the reveal. Submitted automatically when a visitor locks their guess in beat 3.
- **Apply → existing Google Form**, unchanged except for appended UTM fields; team registration.
- **Mailing list → Mailchimp.** New Route Handler `app/api/subscribe/route.ts` (Next.js 16) calls
  the Mailchimp Marketing API server-side (no key on client) to upsert the orphan's email,
  **single opt-in**, tagged by source (`reto` / `final_cta`). Also revives the dead newsletter
  field in `FinalCTA`. Env (server-only via `vercel env`): `MAILCHIMP_API_KEY`,
  `MAILCHIMP_AUDIENCE_ID`, `MAILCHIMP_SERVER_PREFIX`.
- Validation + honeypot on all submissions; success/error states mirror the existing modal UX.

## 7. Instrumentation

Vercel Web Analytics (one-line install). Events:
- `predict_guess` (option + slug + team code present?)
- `reveal_view`
- `invite_send` (channel)
- `teacher_forward`
- `email_capture` (source: reto | final_cta)
- `apply_open`
- `reward_unlock`

## 8. Ceremony payoff

The recorded predictions (Google Form responses, grouped by team code) are revealed at the IYPT
Chile opening ceremony — e.g. the distribution ("de 40 equipos, solo 8 acertaron"), and per-team
callbacks. No build in v1 beyond ensuring the recorded data is clean and groupable; the reveal is
produced from the spreadsheet. (A live on-site aggregate is explicitly deferred — would need real
storage.)

## 9. Scope

**v1 (this spec)**
- One phenomenon (Falling Slinky), scroll-storytelling turnstile below the hero, IYPT reveal held
  until after the payoff.
- Prediction **required** and **recorded** (Predicción Google Form) before apply is reachable.
- Entry fork: invite-your-team (primary) · no-team → Mailchimp + teacher-forward · apply.
- Invite/teacher deep links with team code + UTM passthrough.
- Gated Veritasium reward.
- `app/api/subscribe` + Mailchimp (single opt-in); FinalCTA newsletter wired.
- Vercel Web Analytics + events; `prefers-reduced-motion` fallback; deadline countdown in apply.

**Deferred**
- Multiple rotating phenomena; generated share images; 1v1 duel mode.
- Live on-site prediction aggregate (needs real storage).
- Automated team-matching over captured emails (manual via teacher path in v1).

## 10. Constraints & notes

- **Next.js 16** — not training-data Next.js; read `node_modules/next/dist/docs/` before route
  handlers / client hooks (per `AGENTS.md`).
- Static-first; only new server surface is the subscribe route (Fluid Compute — trivial).
- Honor the design system exactly: paper `#FAFAF8`, navy `#1a3a5c → #2a5a8c`, Cormorant serif /
  Franklin sans / IBM mono, glass cards. New work must look like it was always there.
- Spanish UI, Chilean audience (WhatsApp + Instagram dominant).

## 11. Components (anticipated)

- `components/sections/Reto.tsx` — scroll-storytelling turnstile (client; owns beats + scroll
  progress + prediction submit).
- `components/reto/SlinkyScene.tsx` — sticky animated visual driven by beat/scroll progress.
- `components/reto/EntryFork.tsx` — invite / no-team (Mailchimp + teacher) / apply + gated reward.
- `lib/team-code.ts` — generate/parse the team code carried in invite links.
- `lib/share.ts` — deep link + UTM + native/WhatsApp helpers (invite vs teacher messages).
- `lib/predictions.ts` — submit a prediction to the Predicción Google Form.
- `lib/analytics.ts` — typed event wrappers.
- `app/api/subscribe/route.ts` — Mailchimp member upsert.
- `data/reto.ts` — Falling Slinky story data.
- Edits: `app/page.tsx` (mount Reto below Hero), `FinalCTA.tsx` (wire newsletter),
  `TeamSubmissionModal` (gate behind prediction; append team code + UTM to the apply payload).
