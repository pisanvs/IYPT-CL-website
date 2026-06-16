# "El Reto" Prediction-as-Entry Ritual — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a scroll-storytelling Falling-Slinky physics prediction that every entrant must make (and that gets recorded for the opening ceremony), turning the hook into the funnel's turnstile and "invita a tu equipo" into a guaranteed growth loop.

**Architecture:** A new client `Reto` section mounts below the existing `Hero`, mirroring the established sticky-scroll pattern (`useProblemsScroll` + tall scroll zone + sticky viewport). Pure logic (team codes, share URLs, prediction payloads, Mailchimp) lives in small `lib/` modules that are unit-tested with Vitest. Predictions POST to a dedicated "Predicción" Google Form (the ceremony dataset); orphan emails POST to a single new Next.js route handler that upserts to Mailchimp. Visual/scroll components are verified in the dev-server browser (no brittle animation unit tests).

**Tech Stack:** Next.js 16 (App Router, React 19), TypeScript, Vitest (new), `@vercel/analytics` (new), inline styles + existing CSS design tokens.

**Testing note:** TDD applies to the pure `lib/` modules and the `/api/subscribe` route handler (genuinely unit-testable). React scroll/animation components use explicit dev-server browser verification steps instead of unit tests — honest test design for animation-heavy UI with no existing RTL setup.

**External setup dependency:** Task 6 requires creating a new Google Form ("Predicción") and pasting its `entry.*` field IDs. Task 11 requires Mailchimp credentials. Both are called out as discrete setup steps.

---

## File Structure

| File | Responsibility |
|---|---|
| `vitest.config.ts` | Vitest config (node env, `@/` alias) — **new** |
| `lib/teamCode.ts` | Generate/parse the team code carried in invite links — **new** |
| `lib/share.ts` | Build invite/teacher deep links, UTM params, prefilled messages, fire native/WhatsApp share — **new** |
| `lib/utm.ts` | Read/persist UTM params from the URL (for apply-form attribution) — **new** |
| `lib/predictionForm.ts` | Config (form URL + entry IDs) for the Predicción Google Form — **new** |
| `lib/predictions.ts` | Build payload + submit a prediction to the Predicción form — **new** |
| `lib/analytics.ts` | Typed wrappers over `@vercel/analytics` `track()` — **new** |
| `app/api/subscribe/route.ts` | POST handler → Mailchimp member upsert (single opt-in) — **new** |
| `data/reto.ts` | Falling-Slinky story: beats, options, reveal, IYPT-turn copy — **new** |
| `hooks/useRetoStory.ts` | Beat index from scroll + reduced-motion tap-through — **new** |
| `components/reto/SlinkyScene.tsx` | Sticky animated slinky visual driven by beat/progress — **new** |
| `components/reto/EntryFork.tsx` | The 3-way fork + gated Veritasium reward — **new** |
| `components/sections/Reto.tsx` | Assembles story + prediction submit + fork; reads deep link — **new** |
| `app/page.tsx` | Mount `<Reto/>` below `<Hero/>` — **modify** |
| `app/layout.tsx` | Mount `<Analytics/>` — **modify** |
| `components/sections/FinalCTA.tsx` | Wire newsletter field to `/api/subscribe` — **modify** |
| `components/ui/TeamSubmissionModal.tsx` | Gate behind prediction; append team code + UTM to payload — **modify** |
| `types/index.ts` | Add `RetoStory`, `RetoBeat`, `RetoOption` types — **modify** |

---

## Task 1: Test tooling (Vitest)

**Files:**
- Create: `vitest.config.ts`
- Modify: `package.json`

- [ ] **Step 1: Install Vitest + tsconfig-paths**

Run:
```bash
npm i -D vitest vite-tsconfig-paths
```
Expected: packages added to devDependencies.

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: 'node',
    include: ['lib/**/*.test.ts', 'app/**/*.test.ts'],
  },
});
```

- [ ] **Step 3: Add test scripts to `package.json`**

In the `"scripts"` block add:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: Verify the runner works (no tests yet)**

Run: `npm test`
Expected: Vitest runs and reports "No test files found" (exit 0) — runner is wired.

- [ ] **Step 5: Commit**

```bash
git add vitest.config.ts package.json package-lock.json
git commit -m "test: add Vitest runner for lib + route unit tests"
```

---

## Task 2: `lib/teamCode.ts` — team code generate/parse

A short URL-safe code created by the captain and carried in invite links so teammates' predictions group together (no backend).

**Files:**
- Create: `lib/teamCode.ts`
- Test: `lib/teamCode.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from 'vitest';
import { generateTeamCode, isValidTeamCode } from './teamCode';

describe('teamCode', () => {
  it('generates a 6-char lowercase alphanumeric code', () => {
    const code = generateTeamCode();
    expect(code).toMatch(/^[a-z0-9]{6}$/);
  });

  it('generates distinct codes across calls', () => {
    const codes = new Set(Array.from({ length: 50 }, () => generateTeamCode()));
    expect(codes.size).toBeGreaterThan(45);
  });

  it('accepts valid codes and rejects malformed ones', () => {
    expect(isValidTeamCode('abc123')).toBe(true);
    expect(isValidTeamCode('ABC123')).toBe(false);
    expect(isValidTeamCode('short')).toBe(false);
    expect(isValidTeamCode('')).toBe(false);
    expect(isValidTeamCode('toolong12')).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run lib/teamCode.test.ts`
Expected: FAIL — cannot find module './teamCode'.

- [ ] **Step 3: Write minimal implementation**

```ts
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';
const CODE_LENGTH = 6;

export function generateTeamCode(): string {
  let out = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

export function isValidTeamCode(code: string): boolean {
  return /^[a-z0-9]{6}$/.test(code);
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/teamCode.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/teamCode.ts lib/teamCode.test.ts
git commit -m "feat: add team code generate/validate helpers"
```

---

## Task 3: `lib/share.ts` — invite/teacher links, UTM, messages

**Files:**
- Create: `lib/share.ts`
- Test: `lib/share.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from 'vitest';
import { buildRetoUrl, buildShareText, type ShareKind } from './share';

const ORIGIN = 'https://iypt.pisanvs.cl';

describe('buildRetoUrl', () => {
  it('builds an invite link with slug, team code and invite UTMs', () => {
    const url = new URL(buildRetoUrl(ORIGIN, { slug: 'falling-slinky', teamCode: 'abc123', kind: 'invite' }));
    expect(url.origin + url.pathname).toBe(ORIGIN + '/');
    expect(url.searchParams.get('reto')).toBe('falling-slinky');
    expect(url.searchParams.get('equipo')).toBe('abc123');
    expect(url.searchParams.get('utm_source')).toBe('reto');
    expect(url.searchParams.get('utm_medium')).toBe('invite');
    expect(url.searchParams.get('utm_content')).toBe('falling-slinky');
  });

  it('omits the team code for the teacher link and uses the teacher medium', () => {
    const url = new URL(buildRetoUrl(ORIGIN, { slug: 'falling-slinky', kind: 'teacher' }));
    expect(url.searchParams.has('equipo')).toBe(false);
    expect(url.searchParams.get('utm_medium')).toBe('teacher');
  });
});

describe('buildShareText', () => {
  it('uses challenge framing for an invite', () => {
    const text = buildShareText('invite', 'https://x.cl/?reto=falling-slinky');
    expect(text.toLowerCase()).toContain('equipo');
    expect(text).toContain('https://x.cl/?reto=falling-slinky');
  });

  it('uses mentor framing for a teacher forward', () => {
    const text = buildShareText('teacher', 'https://x.cl/?reto=falling-slinky');
    expect(text.toLowerCase()).toContain('profe');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run lib/share.test.ts`
Expected: FAIL — cannot find module './share'.

- [ ] **Step 3: Write minimal implementation**

```ts
export type ShareKind = 'invite' | 'teacher';

interface RetoUrlOpts {
  slug: string;
  kind: ShareKind;
  teamCode?: string;
}

export function buildRetoUrl(origin: string, opts: RetoUrlOpts): string {
  const url = new URL('/', origin);
  url.searchParams.set('reto', opts.slug);
  if (opts.kind === 'invite' && opts.teamCode) {
    url.searchParams.set('equipo', opts.teamCode);
  }
  url.searchParams.set('utm_source', 'reto');
  url.searchParams.set('utm_medium', opts.kind);
  url.searchParams.set('utm_content', opts.slug);
  return url.toString();
}

export function buildShareText(kind: ShareKind, url: string): string {
  if (kind === 'teacher') {
    return `Profe, quiero competir en el IYPT y necesito armar equipo. ¿Me puede guiar? Primero adivine esto: ${url}`;
  }
  return `Te reto: ¿a que no adivinas qué hace este experimento? Súmate a mi equipo para el IYPT 👉 ${url}`;
}

export function shareReto(kind: ShareKind, url: string): void {
  const text = buildShareText(kind, url);
  if (typeof navigator !== 'undefined' && navigator.share) {
    navigator.share({ text, url }).catch(() => {});
    return;
  }
  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(wa, '_blank', 'noopener,noreferrer');
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/share.test.ts`
Expected: PASS (4 tests). (`shareReto` is browser-only and exercised manually in Task 14.)

- [ ] **Step 5: Commit**

```bash
git add lib/share.ts lib/share.test.ts
git commit -m "feat: add reto share-link, UTM and message helpers"
```

---

## Task 4: `lib/utm.ts` — capture UTM params for apply attribution

**Files:**
- Create: `lib/utm.ts`
- Test: `lib/utm.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from 'vitest';
import { extractUtm, serializeUtm } from './utm';

describe('utm', () => {
  it('extracts the three utm params from a query string', () => {
    const utm = extractUtm('?reto=falling-slinky&utm_source=reto&utm_medium=invite&utm_content=falling-slinky&equipo=abc123');
    expect(utm).toEqual({ utm_source: 'reto', utm_medium: 'invite', utm_content: 'falling-slinky' });
  });

  it('returns an empty object when no utm params present', () => {
    expect(extractUtm('?foo=bar')).toEqual({});
  });

  it('serializes utm into a single readable string', () => {
    expect(serializeUtm({ utm_source: 'reto', utm_medium: 'invite', utm_content: 'falling-slinky' }))
      .toBe('reto / invite / falling-slinky');
    expect(serializeUtm({})).toBe('directo');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run lib/utm.test.ts`
Expected: FAIL — cannot find module './utm'.

- [ ] **Step 3: Write minimal implementation**

```ts
export interface Utm {
  utm_source?: string;
  utm_medium?: string;
  utm_content?: string;
}

export function extractUtm(search: string): Utm {
  const params = new URLSearchParams(search);
  const utm: Utm = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_content'] as const) {
    const v = params.get(key);
    if (v) utm[key] = v;
  }
  return utm;
}

export function serializeUtm(utm: Utm): string {
  if (!utm.utm_source && !utm.utm_medium && !utm.utm_content) return 'directo';
  return [utm.utm_source ?? '-', utm.utm_medium ?? '-', utm.utm_content ?? '-'].join(' / ');
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/utm.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/utm.ts lib/utm.test.ts
git commit -m "feat: add UTM extract/serialize helpers for apply attribution"
```

---

## Task 5: Story types + data (`data/reto.ts`)

**Files:**
- Modify: `types/index.ts`
- Create: `data/reto.ts`

- [ ] **Step 1: Add types to `types/index.ts`**

Append at end of file:
```ts
// ─── Reto (prediction story) ───────────────────────────────────────────────────

export interface RetoOption {
  id: string;        // 'fall' | 'slow' | 'float'
  label: string;     // 'se queda flotando'
  correct: boolean;
}

export interface RetoBeat {
  id: string;        // 'setup' | 'tension' | 'predict' | 'reveal' | 'iypt' | 'fork'
  eyebrow?: string;
  text: string;
}

export interface RetoStory {
  slug: string;            // 'falling-slinky'
  beats: RetoBeat[];
  options: RetoOption[];
  revealHeadline: string;
  revealWhy: string;
  rewardUrl: string;       // Veritasium link
}
```

- [ ] **Step 2: Create `data/reto.ts`**

```ts
import type { RetoStory } from '@/types';

export const FALLING_SLINKY: RetoStory = {
  slug: 'falling-slinky',
  beats: [
    { id: 'setup',   eyebrow: 'Un experimento', text: 'Tienes un slinky colgando de tu mano. Quieto, estirado por su propio peso.' },
    { id: 'tension', text: 'Lo sueltas. En el primer instante… ¿qué hace la parte de abajo?' },
    { id: 'predict', eyebrow: 'Tu predicción queda registrada', text: '¿Qué hace el extremo inferior justo cuando sueltas el slinky?' },
    { id: 'reveal',  text: 'La parte de abajo se queda flotando, quieta en el aire, hasta que el resorte se colapsa entero sobre ella.' },
    { id: 'iypt',    eyebrow: 'Esto es el IYPT', text: 'Esto no estaba en tu libro. Es física real, todavía sin respuesta cerrada — y hay una competencia que se gana investigándola.' },
  ],
  options: [
    { id: 'fall',  label: 'Cae al tiro, como todo',        correct: false },
    { id: 'slow',  label: 'Cae, pero más lento',            correct: false },
    { id: 'float', label: 'Se queda flotando en el aire',   correct: true  },
  ],
  revealHeadline: 'Se queda flotando.',
  revealWhy: 'La parte de abajo no “sabe” que la soltaste: la onda de tensión que viaja por el resorte aún no llega. Hasta que llega, simplemente espera en el aire.',
  rewardUrl: 'https://www.youtube.com/watch?v=uiyMuHuCFo4',
};
```

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add types/index.ts data/reto.ts
git commit -m "feat: add Reto story types and Falling Slinky data"
```

---

## Task 6: Predicción Google Form config + submit (`lib/predictionForm.ts`, `lib/predictions.ts`)

> **SETUP (do this step manually first):** Create a new Google Form titled "Predicción IYPT" with these short-answer questions in order: **Nombre**, **Colegio**, **Código de equipo**, **Predicción**. Open the form's pre-filled-link tool (⋮ → "Get pre-filled link"), fill dummy values, copy the link, and read each `entry.NNN` id from it. Also copy the form's `formResponse` POST URL (replace `/viewform` with `/formResponse` in the form URL). You'll paste these into `lib/predictionForm.ts` in Step 2.

**Files:**
- Create: `lib/predictionForm.ts`
- Create: `lib/predictions.ts`
- Test: `lib/predictions.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect } from 'vitest';
import { buildPredictionParams } from './predictions';

describe('buildPredictionParams', () => {
  it('maps fields onto the configured entry ids', () => {
    const params = buildPredictionParams(
      { name: 'Ana', school: 'Liceo 1', teamCode: 'abc123', prediction: 'Se queda flotando' },
      { name: 'entry.111', school: 'entry.222', teamCode: 'entry.333', prediction: 'entry.444' },
    );
    expect(params.get('entry.111')).toBe('Ana');
    expect(params.get('entry.222')).toBe('Liceo 1');
    expect(params.get('entry.333')).toBe('abc123');
    expect(params.get('entry.444')).toBe('Se queda flotando');
  });

  it('sends an empty string for a missing team code', () => {
    const params = buildPredictionParams(
      { name: 'Ana', school: 'Liceo 1', prediction: 'Cae al tiro' },
      { name: 'entry.111', school: 'entry.222', teamCode: 'entry.333', prediction: 'entry.444' },
    );
    expect(params.get('entry.333')).toBe('');
  });
});
```

- [ ] **Step 2: Run test to verify it fails, then create `lib/predictionForm.ts`**

Run: `npx vitest run lib/predictions.test.ts` → Expected: FAIL (module missing).

Create `lib/predictionForm.ts` (paste the real values from the SETUP step, replacing the example ids):
```ts
// Values come from the "Predicción IYPT" Google Form (see Task 6 SETUP).
export const PREDICTION_FORM_ACTION =
  'https://docs.google.com/forms/d/e/REPLACE_WITH_FORM_ID/formResponse';

export const PREDICTION_ENTRIES = {
  name: 'entry.REPLACE_NAME',
  school: 'entry.REPLACE_SCHOOL',
  teamCode: 'entry.REPLACE_TEAMCODE',
  prediction: 'entry.REPLACE_PREDICTION',
} as const;
```

- [ ] **Step 3: Create `lib/predictions.ts`**

```ts
import { PREDICTION_FORM_ACTION, PREDICTION_ENTRIES } from './predictionForm';

export interface PredictionInput {
  name: string;
  school: string;
  teamCode?: string;
  prediction: string;
}

export type PredictionEntries = Record<keyof PredictionInput, string>;

export function buildPredictionParams(
  input: PredictionInput,
  entries: PredictionEntries,
): URLSearchParams {
  const params = new URLSearchParams();
  params.append(entries.name, input.name);
  params.append(entries.school, input.school);
  params.append(entries.teamCode, input.teamCode ?? '');
  params.append(entries.prediction, input.prediction);
  return params;
}

export async function submitPrediction(input: PredictionInput): Promise<void> {
  const params = buildPredictionParams(input, PREDICTION_ENTRIES);
  await fetch(PREDICTION_FORM_ACTION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
    mode: 'no-cors',
  });
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run lib/predictions.test.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add lib/predictionForm.ts lib/predictions.ts lib/predictions.test.ts
git commit -m "feat: record predictions to the Prediccion Google Form"
```

---

## Task 7: `lib/analytics.ts` — typed Vercel Analytics events

**Files:**
- Modify: `package.json` (install)
- Create: `lib/analytics.ts`
- Test: `lib/analytics.test.ts`

- [ ] **Step 1: Install `@vercel/analytics`**

Run: `npm i @vercel/analytics`
Expected: added to dependencies.

- [ ] **Step 2: Write the failing test**

```ts
import { describe, it, expect, vi } from 'vitest';

const trackMock = vi.fn();
vi.mock('@vercel/analytics', () => ({ track: trackMock }));

import { trackReto } from './analytics';

describe('trackReto', () => {
  it('forwards event name and props to @vercel/analytics track', () => {
    trackReto('predict_guess', { option: 'float', slug: 'falling-slinky' });
    expect(trackMock).toHaveBeenCalledWith('predict_guess', { option: 'float', slug: 'falling-slinky' });
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run lib/analytics.test.ts`
Expected: FAIL — cannot find module './analytics'.

- [ ] **Step 4: Write minimal implementation**

```ts
import { track } from '@vercel/analytics';

export type RetoEvent =
  | 'predict_guess'
  | 'reveal_view'
  | 'invite_send'
  | 'teacher_forward'
  | 'email_capture'
  | 'apply_open'
  | 'reward_unlock';

export function trackReto(event: RetoEvent, props?: Record<string, string | number | boolean>): void {
  track(event, props);
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run lib/analytics.test.ts`
Expected: PASS (1 test).

- [ ] **Step 6: Commit**

```bash
git add lib/analytics.ts lib/analytics.test.ts package.json package-lock.json
git commit -m "feat: add typed Vercel Analytics event wrapper"
```

---

## Task 8: `/api/subscribe` route → Mailchimp (single opt-in)

> **SETUP:** Before Step 4 verification, set env vars locally in `.env.local` (and later via `vercel env`): `MAILCHIMP_API_KEY`, `MAILCHIMP_AUDIENCE_ID`, `MAILCHIMP_SERVER_PREFIX` (e.g. `us21`). Confirm the exact Mailchimp Marketing API request shape with Context7 (`resolve-library-id` → `query-docs` for "Mailchimp Marketing API add member") if anything below 404s.

**Files:**
- Create: `app/api/subscribe/route.ts`
- Test: `app/api/subscribe/route.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);
process.env.MAILCHIMP_API_KEY = 'key-us21';
process.env.MAILCHIMP_AUDIENCE_ID = 'aud123';
process.env.MAILCHIMP_SERVER_PREFIX = 'us21';

import { POST } from './route';

function req(body: unknown) {
  return new Request('http://localhost/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/subscribe', () => {
  beforeEach(() => fetchMock.mockReset());

  it('rejects an invalid email with 400 and does not call Mailchimp', async () => {
    const res = await POST(req({ email: 'not-an-email', source: 'reto' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('silently accepts a honeypot hit without calling Mailchimp', async () => {
    const res = await POST(req({ email: 'a@b.cl', source: 'reto', company: 'bot' }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('upserts a valid email to Mailchimp with subscribed status', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({}) });
    const res = await POST(req({ email: 'Ana@Mail.cl', source: 'reto' }));
    expect(res.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toContain('us21.api.mailchimp.com/3.0/lists/aud123/members/');
    expect(init.method).toBe('PUT');
    const sent = JSON.parse(init.body);
    expect(sent.email_address).toBe('ana@mail.cl');
    expect(sent.status_if_new).toBe('subscribed');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run app/api/subscribe/route.test.ts`
Expected: FAIL — cannot find module './route'.

- [ ] **Step 3: Write minimal implementation**

```ts
import { createHash } from 'crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SubscribeBody {
  email?: string;
  source?: string;
  company?: string; // honeypot — must stay empty
}

export async function POST(request: Request): Promise<Response> {
  let body: SubscribeBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'invalid_json' }, { status: 400 });
  }

  // Honeypot: pretend success, do nothing.
  if (body.company) return Response.json({ ok: true });

  const email = (body.email ?? '').trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: 'invalid_email' }, { status: 400 });
  }

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  const prefix = process.env.MAILCHIMP_SERVER_PREFIX;
  if (!apiKey || !audienceId || !prefix) {
    return Response.json({ error: 'not_configured' }, { status: 500 });
  }

  const hash = createHash('md5').update(email).digest('hex');
  const url = `https://${prefix}.api.mailchimp.com/3.0/lists/${audienceId}/members/${hash}`;
  const auth = Buffer.from(`anystring:${apiKey}`).toString('base64');

  const mcRes = await fetch(url, {
    method: 'PUT',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email_address: email,
      status_if_new: 'subscribed', // single opt-in
      status: 'subscribed',
      tags: [body.source === 'final_cta' ? 'final_cta' : 'reto'],
    }),
  });

  if (!mcRes.ok) {
    return Response.json({ error: 'mailchimp_error' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run app/api/subscribe/route.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```bash
git add app/api/subscribe/route.ts app/api/subscribe/route.test.ts
git commit -m "feat: add /api/subscribe Mailchimp single opt-in route"
```

---

## Task 9: `hooks/useRetoStory.ts` — beat index from scroll + reduced motion

Mirrors `useProblemsScroll` but exposes the active beat and whether reduced motion is on (so the section can render a tap-through fallback).

**Files:**
- Create: `hooks/useRetoStory.ts`

- [ ] **Step 1: Create the hook**

```ts
'use client';

import { useState, useEffect, useRef } from 'react';

export interface RetoStoryState {
  activeBeat: number;
  reducedMotion: boolean;
}

export function useRetoStory(
  wrapperRef: React.RefObject<HTMLElement | null>,
  beatCount: number,
): RetoStoryState {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return; // beats are advanced by buttons instead
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        const el = wrapperRef.current;
        if (!el) { tickingRef.current = false; return; }
        const rect = el.getBoundingClientRect();
        const sh = el.offsetHeight - window.innerHeight;
        const prog = Math.max(0, Math.min(0.9999, -rect.top / sh));
        setActiveBeat(Math.min(beatCount - 1, Math.floor(prog * beatCount)));
        tickingRef.current = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [wrapperRef, beatCount, reducedMotion]);

  return { activeBeat, reducedMotion };
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add hooks/useRetoStory.ts
git commit -m "feat: add useRetoStory scroll/reduced-motion hook"
```

---

## Task 10: `components/reto/SlinkyScene.tsx` — animated visual

A self-contained SVG slinky whose bottom stays fixed while the top collapses as the beat advances. Pure presentational; driven by a `phase` prop (0 = hanging, 1 = fully collapsed).

**Files:**
- Create: `components/reto/SlinkyScene.tsx`

- [ ] **Step 1: Create the component**

```tsx
'use client';

interface Props {
  phase: number;   // 0 hanging → 1 collapsed
  dark?: boolean;  // reveal beat uses dark bg
}

const COILS = 14;

export default function SlinkyScene({ phase, dark = false }: Props) {
  const topY = 40 + phase * 180;          // top falls toward the (fixed) bottom
  const bottomY = 230;                    // bottom stays put until collapse completes
  const stroke = dark ? '#9cc1e6' : '#1a3a5c';
  const coils = Array.from({ length: COILS }, (_, i) => {
    const t = i / (COILS - 1);
    const y = topY + (bottomY - topY) * t;
    return y;
  });
  return (
    <svg viewBox="0 0 200 280" width="100%" height="100%" style={{ maxHeight: '60vh' }} aria-hidden>
      {/* hand / release point */}
      <circle cx="100" cy="34" r="4" fill={stroke} opacity={phase < 0.05 ? 0.9 : 0.2} />
      {coils.map((y, i) => (
        <ellipse key={i} cx="100" cy={y} rx="34" ry="5" fill="none" stroke={stroke} strokeWidth="2" opacity={0.85} />
      ))}
      {/* fixed bottom marker */}
      <ellipse cx="100" cy={bottomY} rx="38" ry="6" fill="none" stroke={dark ? '#bcd6ef' : '#2a5a8c'} strokeWidth="3" />
    </svg>
  );
}
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`, temporarily render `<SlinkyScene phase={0.5} />` somewhere (or wait for Task 12 integration).
Expected: a coil stack whose top sits mid-canvas while the bottom ellipse stays anchored. Revert any temporary render before commit.

- [ ] **Step 3: Commit**

```bash
git add components/reto/SlinkyScene.tsx
git commit -m "feat: add SlinkyScene animated visual"
```

---

## Task 11: `components/reto/EntryFork.tsx` — fork + gated reward

**Files:**
- Create: `components/reto/EntryFork.tsx`

- [ ] **Step 1: Create the component**

```tsx
'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { shareReto, buildRetoUrl } from '@/lib/share';
import { trackReto } from '@/lib/analytics';
import { generateTeamCode } from '@/lib/teamCode';

interface Props {
  slug: string;
  teamCode: string | null;        // from deep link, or null if captain
  onApply: () => void;            // opens TeamSubmissionModal
}

export default function EntryFork({ slug, teamCode, onApply }: Props) {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [emailDone, setEmailDone] = useState(false);
  const [showNoTeam, setShowNoTeam] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const myCode = teamCode ?? generateTeamCode();

  const unlock = () => {
    if (!unlocked) {
      setUnlocked(true);
      trackReto('reward_unlock');
      try { localStorage.setItem('reto_reward', '1'); } catch {}
    }
  };

  const invite = () => {
    shareReto('invite', buildRetoUrl(origin, { slug, kind: 'invite', teamCode: myCode }));
    trackReto('invite_send');
    unlock();
  };

  const teacher = () => {
    shareReto('teacher', buildRetoUrl(origin, { slug, kind: 'teacher' }));
    trackReto('teacher_forward');
    unlock();
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source: 'reto' }),
    });
    setEmailDone(true);
    trackReto('email_capture', { source: 'reto' });
    unlock();
  };

  const apply = () => { onApply(); trackReto('apply_open'); unlock(); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 440 }}>
      <Button onClick={invite}>Invita a tu equipo</Button>

      {!showNoTeam ? (
        <button onClick={() => setShowNoTeam(true)}
          style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', fontFamily: 'var(--sans)', fontSize: '0.85rem', textDecoration: 'underline', cursor: 'pointer' }}>
          No tengo equipo todavía
        </button>
      ) : (
        <div style={{ border: '1px dashed var(--accent-light)', borderRadius: 10, padding: '1rem', background: 'rgba(42,90,140,0.04)' }}>
          {emailDone ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Listo — te avisaremos. Ahora mándaselo a tu profe 👇</p>
          ) : (
            <form onSubmit={submitEmail} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <input type="email" required placeholder="tu@correo.cl" value={email} onChange={(e) => setEmail(e.target.value)}
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 6, padding: '0.55rem 0.75rem', fontFamily: 'var(--sans)', fontSize: '0.85rem' }} />
              <button type="submit" className="iypt-btn iypt-btn-primary" style={{ fontSize: '0.8rem', padding: '0.55rem 1rem' }}>Avísame</button>
            </form>
          )}
          <Button variant="ghost" onClick={teacher}>🎓 Mándaselo a tu profe</Button>
        </div>
      )}

      <button onClick={apply}
        style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '0.8rem', fontFamily: 'var(--sans)', fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
        Ya tenemos equipo — inscribir →
      </button>

      <div style={{ marginTop: '0.5rem', textAlign: 'center' }}>
        {unlocked ? (
          <a href="https://www.youtube.com/watch?v=uiyMuHuCFo4" target="_blank" rel="noopener noreferrer"
            style={{ color: 'var(--accent-light)', fontSize: '0.85rem', textDecoration: 'none' }}>
            🎬 Ver el experimento real en cámara lenta →
          </a>
        ) : (
          <p style={{ color: 'var(--text-faint)', fontSize: '0.78rem' }}>
            🔒 Comparte o déjanos tu correo para desbloquear el experimento real
          </p>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/reto/EntryFork.tsx
git commit -m "feat: add EntryFork with invite/teacher/email exits and gated reward"
```

---

## Task 12: `components/sections/Reto.tsx` — assemble the story

**Files:**
- Create: `components/sections/Reto.tsx`

- [ ] **Step 1: Create the section**

```tsx
'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import SlinkyScene from '@/components/reto/SlinkyScene';
import EntryFork from '@/components/reto/EntryFork';
import TeamSubmissionModal from '@/components/ui/TeamSubmissionModal';
import { useRetoStory } from '@/hooks/useRetoStory';
import { FALLING_SLINKY } from '@/data/reto';
import { submitPrediction } from '@/lib/predictions';
import { isValidTeamCode } from '@/lib/teamCode';
import { trackReto } from '@/lib/analytics';

export default function Reto() {
  const story = FALLING_SLINKY;
  const scrollRef = useRef<HTMLDivElement>(null);
  const { activeBeat, reducedMotion } = useRetoStory(scrollRef, story.beats.length);
  const [beat, setBeat] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [teamCode, setTeamCode] = useState<string | null>(null);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('equipo');
    if (code && isValidTeamCode(code)) setTeamCode(code);
  }, []);

  const currentBeat = reducedMotion ? beat : activeBeat;
  const phase = Math.min(1, currentBeat / (story.beats.length - 2)); // collapse by reveal beat
  const beatData = story.beats[currentBeat];
  const isReveal = beatData?.id === 'reveal';
  const isFork = currentBeat >= story.beats.length - 1;

  const chooseGuess = useCallback((optId: string) => {
    if (guess) return;
    const opt = story.options.find((o) => o.id === optId);
    if (!opt) return;
    setGuess(optId);
    trackReto('predict_guess', { option: optId, slug: story.slug });
    const params = new URLSearchParams(window.location.search);
    submitPrediction({
      name: 'anónimo', // replaced by name capture in apply flow; ceremony groups by team code
      school: '',
      teamCode: params.get('equipo') ?? '',
      prediction: opt.label,
    }).catch(() => {});
  }, [guess, story]);

  useEffect(() => { if (isReveal) trackReto('reveal_view'); }, [isReveal]);

  return (
    <section id="reto" style={{ position: 'relative', zIndex: 20 }}>
      <div ref={scrollRef} style={{ height: reducedMotion ? 'auto' : '500vh', position: 'relative' }}>
        <div style={{ position: reducedMotion ? 'static' : 'sticky', top: 0, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: isReveal ? '#0e1b2a' : 'transparent', transition: 'background 0.6s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '2rem', maxWidth: 1100, padding: '2rem clamp(1.5rem,4vw,3rem)', width: '100%', alignItems: 'center' }}>
            <div style={{ minHeight: 280 }}>
              <SlinkyScene phase={phase} dark={isReveal} />
            </div>
            <div style={{ color: isReveal ? '#f3f6fa' : 'var(--text)' }}>
              {beatData?.eyebrow && (
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '3px', textTransform: 'uppercase', color: isReveal ? '#7fa8d0' : 'var(--text-tertiary)', marginBottom: '1rem' }}>{beatData.eyebrow}</div>
              )}
              <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.6rem,3vw,2.4rem)', lineHeight: 1.2, fontWeight: 400 }}>
                {isReveal ? story.revealHeadline : beatData?.text}
              </p>

              {beatData?.id === 'predict' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1.5rem', maxWidth: 360 }}>
                  {story.options.map((o) => (
                    <button key={o.id} onClick={() => chooseGuess(o.id)} disabled={!!guess}
                      style={{ textAlign: 'left', padding: '0.7rem 1rem', borderRadius: 8, cursor: guess ? 'default' : 'pointer', fontFamily: 'var(--sans)', fontSize: '0.9rem',
                        border: `1px solid ${guess === o.id ? 'var(--accent)' : 'var(--border)'}`,
                        background: guess === o.id ? 'var(--accent)' : '#fff',
                        color: guess === o.id ? '#fff' : 'var(--text)' }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              )}

              {isReveal && (
                <>
                  <p style={{ marginTop: '1rem', fontSize: '0.95rem', lineHeight: 1.6, color: '#9cc1e6', fontWeight: 300 }}>{story.revealWhy}</p>
                  {guess && (
                    <p style={{ marginTop: '0.75rem', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: story.options.find((o) => o.id === guess)?.correct ? '#7ee0a0' : '#e0a07e' }}>
                      {story.options.find((o) => o.id === guess)?.correct ? 'Acertaste ✓' : 'No era — pero casi nadie acierta.'}
                    </p>
                  )}
                </>
              )}

              {isFork && (
                <div style={{ marginTop: '1.5rem' }}>
                  <EntryFork slug={story.slug} teamCode={teamCode} onApply={() => setModalOpen(true)} />
                </div>
              )}
            </div>
          </div>

          {reducedMotion && !isFork && (
            <button onClick={() => setBeat((b) => Math.min(story.beats.length - 1, b + 1))}
              style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }}
              className="iypt-btn iypt-btn-ghost">Continuar ↓</button>
          )}
        </div>
      </div>
      <TeamSubmissionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
```

- [ ] **Step 2: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add components/sections/Reto.tsx
git commit -m "feat: add Reto section assembling story, prediction, fork"
```

---

## Task 13: Mount `<Reto/>` below the hero

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Import and mount**

In `app/page.tsx`, add the import after the `Hero` import:
```tsx
import Reto from '@/components/sections/Reto';
```
And insert `<Reto />` between `<Hero />` and `<LogoBar />`:
```tsx
        <Hero />
        <Reto />
        <LogoBar />
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`, open `http://localhost:3000`.
Expected: below the hero, scrolling advances the slinky story setup → tension → predict → reveal (dark) → IYPT → fork. Clicking a guess locks it; reveal shows right/wrong. The fork shows "Invita a tu equipo" + "No tengo equipo" + "inscribir".

- [ ] **Step 3: Verify deep link + reduced motion**

Open `http://localhost:3000/?reto=falling-slinky&equipo=abc123` and confirm it loads the story. Then in DevTools enable "Emulate prefers-reduced-motion: reduce" and reload — confirm the "Continuar ↓" tap-through works instead of scroll.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: mount Reto prediction section below the hero"
```

---

## Task 14: Wire FinalCTA newsletter → `/api/subscribe`

**Files:**
- Modify: `components/sections/FinalCTA.tsx`

- [ ] **Step 1: Replace the no-op form submit**

In `FinalCTA.tsx`, change the newsletter `<form onSubmit={(e) => e.preventDefault()}>` to call the route. Add near the other hooks:
```tsx
const [subDone, setSubDone] = useState(false);
const submitNewsletter = async (e: React.FormEvent) => {
  e.preventDefault();
  await fetch('/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, source: 'final_cta' }),
  });
  setSubDone(true);
  setEmail('');
};
```
Set the form to `onSubmit={submitNewsletter}` and, when `subDone`, render "¡Listo! Te avisaremos." in place of the helper line.

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`, submit the FinalCTA newsletter with a test email (Mailchimp env must be set), confirm success state and a new contact in Mailchimp.

- [ ] **Step 3: Commit**

```bash
git add components/sections/FinalCTA.tsx
git commit -m "feat: wire FinalCTA newsletter to Mailchimp subscribe route"
```

---

## Task 15: Gate apply modal behind prediction + append team code/UTM

**Files:**
- Modify: `components/ui/TeamSubmissionModal.tsx`

- [ ] **Step 1: Append attribution fields to the apply payload**

In `handleSubmit`, after the existing `FIELDS.forEach(...)` loop and before the `fetch`, capture and append the UTM + team code (use a plain text question added to the apply Google Form for each; create those two questions and read their `entry.*` ids the same way as Task 6 SETUP, then add to `FIELDS` or append directly):
```ts
import { extractUtm, serializeUtm } from '@/lib/utm';
// ...
const search = window.location.search;
const code = new URLSearchParams(search).get('equipo') ?? '';
params.append('entry.REPLACE_TEAMCODE_APPLY', code);
params.append('entry.REPLACE_UTM_APPLY', serializeUtm(extractUtm(search)));
```

- [ ] **Step 2: Add a soft prediction gate**

Add a `hasPredicted` check using `localStorage` (set in `Reto` when a guess is locked — add `try { localStorage.setItem('reto_predicted', '1'); } catch {}` inside `chooseGuess` in `Reto.tsx`). If not predicted, the modal shows a one-line nudge "Primero haz tu predicción ↑" with a button that closes the modal and scrolls to `#reto`. Implement at the top of the modal body:
```tsx
const predicted = typeof window !== 'undefined' && localStorage.getItem('reto_predicted') === '1';
```
Render the nudge instead of the form when `!predicted`.

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`. Without predicting, opening apply shows the nudge. After predicting, the form shows; submitting adds the team code + UTM columns to the apply form responses.

- [ ] **Step 4: Commit**

```bash
git add components/ui/TeamSubmissionModal.tsx components/sections/Reto.tsx
git commit -m "feat: gate apply behind prediction and append team code + UTM"
```

---

## Task 16: Mount Vercel Analytics + final integration pass

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Mount `<Analytics/>`**

In `app/layout.tsx`, import and render inside `<body>` (after `{children}`):
```tsx
import { Analytics } from '@vercel/analytics/react';
// ...
        {children}
        <Analytics />
```

- [ ] **Step 2: Full typecheck + lint + unit tests**

Run:
```bash
npx tsc --noEmit && npm run lint && npm test
```
Expected: all pass.

- [ ] **Step 3: Production build**

Run: `npm run build`
Expected: build succeeds, `/api/subscribe` listed as a route.

- [ ] **Step 4: End-to-end manual verification**

With dev server + Mailchimp/Form env set, walk the full funnel: scroll story → guess (check the Predicción form gets a response row) → reveal → fork → invite (native/WhatsApp share opens with the deep link) → no-team email (Mailchimp contact appears, tagged `reto`) → teacher forward → reward unlocks → apply (team code + UTM appear in apply form responses). Confirm Vercel Analytics events in the dashboard (or `track` network calls).

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: mount Vercel Web Analytics"
```

---

## Self-Review notes (for the implementer)

- **Env vars** (`MAILCHIMP_API_KEY`, `MAILCHIMP_AUDIENCE_ID`, `MAILCHIMP_SERVER_PREFIX`) must be set via `vercel env` for preview/production, not just `.env.local`.
- **Google Form entry ids** (`REPLACE_*`) in `lib/predictionForm.ts` and `TeamSubmissionModal` are real setup steps — the build compiles without them but data won't record until filled.
- **Confirm the Mailchimp request shape** with Context7 if the live API 4xxs (the test mocks fetch and won't catch a wrong field name).
- The anonymous prediction (`name: 'anónimo'`) is intentional for v1 — predictions group by **team code** for the ceremony; per-student names arrive through the apply form. Revisit if the ceremony reveal needs names per prediction.
- **Deadline countdown deliberately omitted** (spec §9 listed it for v1). The configured inscription deadline is "30 abril 2026", which is already in the past as of the build date (2026-06-16) — a live countdown would render negative. Action for the user: confirm the *real* current-cycle deadline; once provided, add a countdown to the apply CTA in a fast-follow. The existing static "cierran el 30 de abril de 2026" copy in `FinalCTA`/`Hero` should also be updated to the correct date.
