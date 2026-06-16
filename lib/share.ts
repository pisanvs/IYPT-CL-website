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
