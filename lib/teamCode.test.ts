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
