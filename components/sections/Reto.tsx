'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import EntryFork from '@/components/reto/EntryFork';
import TeamSubmissionModal from '@/components/ui/TeamSubmissionModal';
import { useRetoStory } from '@/hooks/useRetoStory';
import { FALLING_SLINKY } from '@/data/reto';
import { submitPrediction } from '@/lib/predictions';
import { isValidTeamCode } from '@/lib/teamCode';
import { trackReto } from '@/lib/analytics';

// three.js is heavy + browser-only — load it client-side and keep it off the homepage's critical bundle.
const SlinkyScene = dynamic(() => import('@/components/reto/SlinkyScene'), {
  ssr: false,
  loading: () => <div style={{ minHeight: 300 }} />,
});

export default function Reto() {
  const story = FALLING_SLINKY;
  const scrollRef = useRef<HTMLDivElement>(null);
  const { activeBeat, reducedMotion } = useRetoStory(scrollRef, story.beats.length);
  const [beat, setBeat] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [teamCode, setTeamCode] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const revealTrackedRef = useRef(false);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('equipo');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time SSR-safe read of the invite deep link on mount
    if (code && isValidTeamCode(code)) setTeamCode(code);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const currentBeat = reducedMotion ? beat : activeBeat;
  const beatData = story.beats[currentBeat];
  const isReveal = beatData?.id === 'reveal';
  const isFork = currentBeat >= story.beats.length - 1;

  const chooseGuess = useCallback((optId: string) => {
    if (guess) return;
    const opt = story.options.find((o) => o.id === optId);
    if (!opt) return;
    setGuess(optId);
    try { localStorage.setItem('reto_predicted', '1'); } catch {}
    trackReto('predict_guess', { option: optId, slug: story.slug });
    const params = new URLSearchParams(window.location.search);
    submitPrediction({
      name: 'anónimo', // replaced by name capture in apply flow; ceremony groups by team code
      school: '',
      teamCode: params.get('equipo') ?? '',
      prediction: opt.label,
    }).catch(() => {});
  }, [guess, story]);

  useEffect(() => {
    if (isReveal && !revealTrackedRef.current) {
      revealTrackedRef.current = true;
      trackReto('reveal_view');
    }
  }, [isReveal]);

  return (
    <section id="reto" style={{ position: 'relative', zIndex: 20 }}>
      <div ref={scrollRef} style={{ height: reducedMotion ? 'auto' : '500vh', position: 'relative' }}>
        <div style={{ position: reducedMotion ? 'static' : 'sticky', top: 0, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: isReveal ? '#0e1b2a' : 'transparent', transition: 'background 0.6s' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'minmax(0,1fr) minmax(0,1fr)', gap: isMobile ? '1.25rem' : '2rem', maxWidth: 1100, padding: '2rem clamp(1.5rem,4vw,3rem)', width: '100%', alignItems: 'center' }}>
            <div style={{ minHeight: 280 }}>
              <SlinkyScene mode={isReveal || isFork ? 'drop' : 'hold'} dark={isReveal} />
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
                  <EntryFork slug={story.slug} teamCode={teamCode} rewardUrl={story.rewardUrl} onApply={() => setModalOpen(true)} />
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
