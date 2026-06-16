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
