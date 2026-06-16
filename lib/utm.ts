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
