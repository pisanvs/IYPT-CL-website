'use client';

import { useState, useMemo } from 'react';
import Button from '@/components/ui/Button';
import { shareReto, buildRetoUrl } from '@/lib/share';
import { trackReto } from '@/lib/analytics';
import { generateTeamCode } from '@/lib/teamCode';

interface Props {
  slug: string;
  teamCode: string | null;        // from deep link, or null if captain
  rewardUrl: string;              // unlocked-reward video (Veritasium)
  onApply: () => void;            // opens TeamSubmissionModal
}

export default function EntryFork({ slug, teamCode, rewardUrl, onApply }: Props) {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [emailDone, setEmailDone] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [showNoTeam, setShowNoTeam] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const myCode = useMemo(() => teamCode ?? generateTeamCode(), [teamCode]);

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
    setEmailError(false);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'reto' }),
      });
      if (!res.ok) throw new Error('subscribe_failed');
      setEmailDone(true);
      trackReto('email_capture', { source: 'reto' });
      unlock();
    } catch {
      setEmailError(true);
    }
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
          {emailError && (
            <p style={{ fontSize: '0.78rem', color: '#b91c1c', marginBottom: '0.75rem' }}>No pudimos guardarte. Intenta de nuevo.</p>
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
          <a href={rewardUrl} target="_blank" rel="noopener noreferrer"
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
