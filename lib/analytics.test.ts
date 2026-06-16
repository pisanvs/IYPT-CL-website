import { describe, it, expect, vi } from 'vitest';

vi.mock('@vercel/analytics');

import { trackReto } from './analytics';
import * as analytics from '@vercel/analytics';

describe('trackReto', () => {
  it('forwards event name and props to @vercel/analytics track', () => {
    const trackMock = vi.spyOn(analytics, 'track');
    trackReto('predict_guess', { option: 'float', slug: 'falling-slinky' });
    expect(trackMock).toHaveBeenCalledWith('predict_guess', { option: 'float', slug: 'falling-slinky' });
  });
});
