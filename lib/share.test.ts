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
