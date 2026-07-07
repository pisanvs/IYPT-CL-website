# Design — IYPT Chile sponsor deck

**Date:** 2026-07-07
**Status:** Approved (design), pending spec review
**Topic:** A standalone, shareable one-pager pitching corporate sponsors on funding IYPT Chile's
national tournament and the winning team's trip to IYPT 2027 (Auckland, NZ) — structured as a
two-round, milestone-gated commitment modeled on the organizer's prior TEDxLINTAC Youth sponsor
dossier.

---

## 1. Problem & context

`iypt-app` is the recruitment funnel for IYPT Chile (see
`docs/superpowers/specs/2026-06-16-prediction-hook-design.md`). It drives student/team
applications. It does **not** address funding: organizing the national tournament (venue, judges,
production, flying in MIT-affiliated mentors) and — if Chile's team qualifies to travel — sending
a delegation to the 40th IYPT in Auckland, New Zealand (July 2027) both cost real money that
doesn't yet have a funding source.

The organizer has run a comparable sponsor ask before (TEDxLINTAC Youth, Aug 2025): a three-tier
(Platinum/Gold/Silver) flat sponsorship with logo/media/activation benefits. This design reuses
that proven shape but adds a mechanic TEDx didn't need: **staged, milestone-gated escalation**,
since the international-trip cost is only real once Chile has proven traction (registrations,
reach) and only needed months after the initial ask.

This is a content/marketing deliverable, not a software feature — the "build" step is authoring
one shareable web artifact, not shipping app code.

## 2. Goals & success metrics

**Goals**
- Give the organizer a single link to send to prospective sponsors, credible enough to close
  Round 1 commitments now.
- Structure the ask so sponsors face low risk up front (Round 1) with a clear, provable path to a
  bigger ask (Round 2) instead of asking for the full international-trip budget speculatively.
- Let sponsors choose their commitment level explicitly at signup (one-time vs. staged) so no one
  is surprised later by an escalation clause they never agreed to.
- Ground every claim in real, checkable data: this repo's own IYPT stats/timeline data, and IYPT
  2027's confirmed host (Auckland).

**Success metric:** the organizer can send this link to a sponsor conversation and get a same-call
"yes" on a Round 1 tier without further back-and-forth on structure.

## 3. Audience & ask

Corporate sponsors and institutions the organizer is already in conversation with. The ask is
**monetary**, with in-kind participation (activations, content collabs) layered on top, mirroring
the TEDx dossier's "your role as a partner" section.

## 4. Format & visual direction

A single scrollable web page (Claude Artifact), not a literal slide deck — sponsors read it like
a page, not click through slides. Visually it extends the existing recruitment site's design
system rather than inventing a new one:

- Background `#FAFAF8` / warm `#F5F4F0`, navy accent gradient `#1a3a5c → #2a5a8c`
- Cormorant serif for display type, Franklin sans for body, IBM Plex Mono for the equation motif
- Same glass-card and button treatment as `app/globals.css` (`--glass-bg`, `--glass-shadow`,
  `.iypt-btn-primary`)

This makes the deck feel like an official extension of the site sponsors may have already seen,
not a disconnected PDF.

## 5. Structure (page order)

1. **Hero** — "IYPT Chile" framed as a partnership ask, not a charity ask.
2. **What is IYPT** — reuses `data/stats.ts` (38+ países, 39ª edición, 5 Physics Fights, 17
   problemas) plus the confirmed 2027 fact: Auckland, Nueva Zelanda, Universidad de Auckland,
   julio 2027, 40ª edición.
3. **Ronda 1 — La base** ($10.000.000 CLP target) — tier table, what it funds, and the two
   commitment tracks (see §7).
4. **Otras formas de apoyar** — the in-kind menu, equivalency framing, and open invitation to
   pitch a custom proposal (see §8).
5. **El camino a Ronda 2** — the 3-of-5 milestone scorecard (see §9), checked January 2027.
6. **Ronda 2 — Internacional** — the Auckland-trip + event-scaling budget (see §10), the 3×
   escalation mechanic, and the explicit forfeiture clause for the staged track.
7. **Contacto** — email / phone / site fields, styled after the TEDx dossier's contact block,
   left as placeholders for the organizer to fill in with real values before sending.

## 6. Content sourced from real data

- IYPT 2027 host confirmed via web search: University of Auckland City Campus, July 2027, 40th
  edition, ~36 countries (Scoop NZ / iypt.org.nz).
- National tournament stats reused verbatim from `data/stats.ts` and `data/timeline.ts` (no new
  invented claims about the existing national funnel).
- IYPT participation costs are **not** publicly itemized per team; the Round 2 budget (§9) is
  explicitly labeled as an estimate assembled from the organizer's own flight-cost figure, public
  average Auckland hotel rates, and IYPT's publicly reported fee range — not a quote. The deck
  must visibly flag this ("estimado — sujeto a confirmación") rather than present it as final.

## 7. Ronda 1 — tiers, benefits, and the two commitment tracks

Target: **$10.000.000 CLP**, raised from a handful of sponsors rather than many small ones.

| | Bronce | Plata | Oro |
|---|---|---|---|
| Aporte | $2.000.000 | $4.000.000 | $6.000.000 |
| Logo en sitio web y RRSS | ✅ | ✅ | ✅ |
| Mención en materiales oficiales | ✅ | ✅ | ✅ |
| Presencia en la final nacional (stand/activación) | | ✅ | ✅ |
| Reconocimiento destacado + contenido RRSS colaborativo | | | ✅ |

What Ronda 1 funds: organizing the national tournament and its auxiliary events/competitions, plus
flying in MIT-affiliated mentors for the national final.

**Two tracks, chosen explicitly at signup, same tier prices/benefits either way:**

- **Aporte único (Ronda 1 solamente):** the tier commitment is the whole relationship. No further
  ask, no escalation clause, no forfeiture risk. For sponsors who want to back the national
  campaign only.
- **Aporte escalonado (camino a Ronda 2):** signals intent to go all the way to Auckland. This is
  the track subject to the Ronda 2 milestone gate and escalation ask in §9 — including the
  forfeiture clause. The deck must state plainly, next to this option, that declining the Ronda 2
  ask (if unlocked) removes the sponsor from all materials going forward; the *aporte único* track
  never carries this risk because it never opted into a second ask.

## 8. Otras formas de apoyar — the in-kind track

Not every prospective sponsor can commit $2M+ in cash. This section is a lower-friction on-ramp
into the same tier system for donations of goods/services/time, positioned directly after the
Ronda 1 tier table (§7) since it feeds into it rather than sitting apart.

**Menu (placeholder categories, organizer can edit before send):**
- Materiales y equipo de laboratorio para los 17 problemas
- Venue, audio/video o catering para la final nacional
- Transporte para equipos de regiones a las rondas clasificatorias
- Mentoría técnica o jueces para los Physics Fights
- Diseño, fotografía/video, o cobertura de prensa
- Merch del equipo (uniformes, credenciales) o premios

**Equivalency mechanic:** in-kind contributions count toward the sponsor's Bronce/Plata/Oro
benefit level (an in-kind donation covering, say, the national final's venue can earn Plata-level
benefits even without a $4M cash transfer), not just a token thank-you. There is deliberately **no
fixed conversion table** in the deck (e.g. no "$X of catering = Y tier") — value is assessed by the
organizer case by case, since in-kind value is inherently harder to price than cash and a rigid
formula would either lowball generous offers or overcommit benefits for low-value ones.

**Open invitation to negotiate:** the deck explicitly invites sponsors to pitch a custom proposal
directly to the organizer rather than picking only from the menu or the cash tiers — a strong or
strategically valuable in-kind offer can unlock benefits above what a strict equivalency would
suggest, at the organizer's discretion. Sample copy: *"¿Tienes una idea distinta? Escríbenos —
evaluamos cada propuesta y una buena idea puede valer más de lo que parece."* This keeps the
organizer free to make generous, judgment-based deals rather than being boxed in by a published
formula.

## 9. El camino a Ronda 2 — the 3-of-5 milestone scorecard

Presented as a visual scorecard: hitting **3 of these 5** by **January 2027** (after the national
final and before international-trip planning must lock in for July 2027) unlocks the Ronda 2 ask
for sponsors on the *aporte escalonado* track. All five are placeholders pending real thresholds —
each is chosen to be provable from data this app already instruments:

1. **Inscripciones de equipos** — X+ equipos registrados nacionalmente al cierre de inscripciones
   (from the team-code system).
2. **Alcance geográfico** — equipos de X+ regiones de Chile (beyond Región Metropolitana).
3. **Alcance digital** — X+ visitantes del sitio / suscriptores de correo / shares con UTM
   (Vercel Analytics + Mailchimp + `lib/utm.ts`).
4. **Prensa ganada** — X+ menciones en medios cubriendo el torneo.
5. **Ejecución de la final nacional** — final de Physics Fights realizada con éxito, X+
   asistentes/espectadores del streaming.

The organizer will supply the real X thresholds before send; the deck should render the "X" as a
clearly-marked TBD, not a guessed number, since these are commitments the organizer will be held
to.

## 10. Ronda 2 — international trip + event scale-up

Unlocked only for *aporte escalonado* sponsors once §9's gate is hit. Ask: **≈3× the sponsor's
Ronda 1 tier** (Bronce → +$6.000.000, Plata → +$12.000.000, Oro → +$18.000.000), which lands close
to the estimated total need below.

Budget estimate (7-person delegation: 5 estudiantes + 2 profesores/coaches; explicitly labeled
"estimado — sujeto a confirmación" in the deck):

| Ítem | Estimado (CLP) | Basis |
|---|---|---|
| Vuelos internacionales (7 × $1.500.000) | $10.500.000 | organizer-supplied per-person figure |
| Alojamiento y viáticos en Auckland (~10 noches) | $4.500.000 | public Auckland hotel averages (3–4★, ~NZD 80–120/noche) |
| Inscripción / cuotas IYPT | $3.000.000 | IYPT's publicly reported international fee range |
| Visas y seguros de viaje | $700.000 | NZeTA + travel insurance, 7 personas |
| Honorarios mentores/jueces galardonados | $3.500.000 | organizer request, no external benchmark |
| Escalamiento del evento nacional (venue, producción, streaming) | $4.000.000 | organizer request, no external benchmark |
| Contingencia (10%) | $2.620.000 | standard buffer |
| **Total Ronda 2** | **≈ $28.800.000** | |

## 11. Forfeiture rule (explicit, stated in the deck)

Applies **only** to the *aporte escalonado* track. If the 3-of-5 gate is hit and a sponsor
declines the Ronda 2 ask, they are removed from all materials going forward — no partial credit,
no frozen Ronda-1-only recognition. *Aporte único* sponsors are never subject to this, by
construction.

## 12. Contact block

Placeholder fields only (email / phone / site), in the same compact style as the TEDx dossier's
contact line. The organizer fills in real values before the link is sent to anyone.

## 13. Explicitly out of scope

- No nonprofit/legal-entity disclosure in the deck (entity isn't formed yet; to be handled
  conversationally with sponsors who ask, per organizer decision).
- No speaker/mentor identities beyond what's named in §14 (mirrors the TEDx dossier's
  confidentiality stance for anything still unconfirmed).
- No app code changes — this is a standalone artifact, not a new route in `iypt-app`.

## 14. Build addendum — sections added during implementation

Added after the initial approval, in response to direct follow-up requests, before the deck was
finalized:

- **Organizer credential, not program track record** — TEDxLINTAC Youth is *not* IYPT Chile's
  track record and the deck must not imply organizational continuity between the two. It appears
  only as a single line on Max Morel's own "Organizador" card in §"El equipo" (personal
  experience producing a TED-licensed event), not as a standalone credibility section framing
  IYPT Chile as "born from the same team." An earlier draft did this and was corrected per
  explicit organizer feedback.
- **El programa — event roadmap** — the national tournament is reframed as a season, not a single
  event: Inauguración → Hackathon de Física (teams tackle a handful of the 17 problems,
  hackathon-format) → Ceremonia (the public reveal of "El Reto" predictions, tying to
  `2026-06-16-prediction-hook-design.md`) → Rondas clasificatorias → Final nacional → IYPT
  Internacional (Auckland). This is a real numbered sequence, so numbered markers are used here
  only (not decoratively elsewhere in the deck).
- **El equipo** — role-based cards (MIT mentor, Poland-experienced international judge, national
  academic jury from PUC/UChile/USACH, the student pool itself) with names explicitly marked
  "por confirmar" rather than invented, consistent with the milestone-threshold placeholder
  convention in §9.
- **Alcance y red** — reach/social-proof section: the AJCT partnership (Chile's largest youth
  science network), Julieta Flores (first Chilean in the GQMC network) as ambassador, and two
  anonymized influencer follower-count stats (100K+ / 65K+) explicitly held confidential —
  mirroring the TEDx dossier's own "mantener confidencialidad sobre charlistas" convention.
- **Respaldo académico** — the existing site's university affiliation logos (PUC, U. de Chile,
  USACH, MIT) reframed as institutional social proof, rendered as text wordmarks rather than
  hotlinked images (the Artifact CSP blocks remote image/font requests).

A working copy of the built deck lives at `docs/sponsor-deck/index.html` in this repo (not part
of the Next.js app — a standalone file), in addition to the hosted Artifact link shared with the
organizer.

## 15. Copy rewrite — the "reboot" narrative

The first draft's copy was generic and was rejected. Rewritten after pulling real context from
the organizer's own planning vault (`Projects/IYPT/` notes) and iypt.org, and restructured around
Cialdini's influence principles rather than an info-dump of every fact gathered:

- **The real story:** Chile ran IYPT 2015–2019 with MIT support; Colegio Alianza Austral
  (Coyhaique) reached IYPT 2018 in Beijing — the only Chilean team ever to reach internationals.
  It stopped because the program depended entirely on university funding/distribution with no
  second anchor. The dormant `@iyptchile` social accounts (inactive since 2019) are a real,
  checkable artifact of that history. This is the deck's spine: it's a comeback, not a cold start
  — *liking/authority* through honesty about why it failed, *consistency* by naming the concrete
  structural fix (decentralized model, direct school outreach, 15-month build-up) rather than
  vague reassurance.
- **Real team, not placeholders:** replaced invented "nombre por confirmar" cards with the actual
  organizing team from the vault — Max Morel (lead; TEDx credential stays personal, per §14),
  Marina Stepanova (USACH, IYPT Chile's official international representative — an *authority*
  signal stronger than any placeholder), Mateusz Tarczynski (Poland, IYPT alumnus, weekly
  technical coaching), Maximiliano Montenegro (UC physics academic, national jury), Sasha
  Churikova (MIT '16, part of the 2015–2019 organization — the explicit knowledge-transfer link
  named in the Ronda 1 ask: her flight is what Ronda 1 funds).
- **IYPT's own facts, not just Chile's:** pulled from iypt.org — founded 1988, IUPAP medal in
  2013 for its contribution to physics education, and the Reporter/Opponent/Reviewer
  Physics-Fight structure with concrete example problems (Leidenfrost effect, chain fountain) from
  the vault's own educational pitch doc — used to build authority and make the format vivid
  instead of restating abstract stats already in the hero.
- **Selective, not exhaustive:** organizer notes contain far more (contact-by-contact outreach
  tactics, KPI trackers, WhatsApp scripts) that stays out of the sponsor-facing deck entirely —
  it's internal execution detail, not part of the pitch.
