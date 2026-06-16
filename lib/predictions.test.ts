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
