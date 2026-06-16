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
