// TeamSubmissionModal.tsx
'use client';
import { useState, useRef, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { extractUtm, serializeUtm } from '@/lib/utm';

interface TeamSubmissionModalProps {
  open: boolean;
  onClose: () => void;
}

const FIELDS = [
  { name: 'school',   entry: 'entry.2147189429', label: 'Colegio',            type: 'text',  autoComplete: 'organization',    span: 2 },
  { name: 'students', entry: 'entry.1950610504', label: 'Nombres de alumnos', type: 'text',  autoComplete: 'off',             span: 2 },
  { name: 'mentor',   entry: 'entry.596905771',  label: 'Profesor guía',      type: 'text',  autoComplete: 'off',             span: 1 },
  { name: 'phone',    entry: 'entry.967377444',  label: 'Teléfono',           type: 'tel',   autoComplete: 'tel',             span: 1 },
  { name: 'region',   entry: 'entry.884151199',  label: 'Región',             type: 'text',  autoComplete: 'address-level1',  span: 1 },
  { name: 'email',    entry: 'emailAddress',     label: 'Email de contacto',  type: 'email', autoComplete: 'email',           span: 1 },
] as const;

export default function TeamSubmissionModal({ open, onClose }: TeamSubmissionModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [predicted, setPredicted] = useState(true);

  useEffect(() => {
    if (!open) return;
    try { setPredicted(localStorage.getItem('reto_predicted') === '1'); } catch { setPredicted(true); }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const params = new URLSearchParams();
    FIELDS.forEach(f => params.append(f.entry, data.get(f.name) as string));
    params.append('fvv', '1');
    params.append('emailReceipt', 'true');
    params.append('pageHistory', '0');
    // Attribution: carry the team code + the share UTM into the apply response
    // (create these two extra short-answer questions on the apply Google Form
    // and replace the entry ids below — see plan Task 15).
    const search = window.location.search;
    params.append('entry.REPLACE_TEAMCODE_APPLY', new URLSearchParams(search).get('equipo') ?? '');
    params.append('entry.REPLACE_UTM_APPLY', serializeUtm(extractUtm(search)));
    try {
      await fetch('https://docs.google.com/forms/d/e/1FAIpQLScg34y6fYRRIM0AU74XNAmWcyU8XUfg2D-u30X-6iD34ziwjg/formResponse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
        mode: 'no-cors',
      });
      setSuccess(true);
      form.reset();
    } catch {
      setError('No se pudo enviar el formulario. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <p className="modal-eyebrow">Clasificatorio Nacional 2026</p>
            <h2 className="modal-title">Inscribir equipo</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="modal-divider" />

        {success ? (
          <div className="modal-success">
            <div className="modal-success-icon">✓</div>
            <p className="modal-success-title">Inscripción recibida</p>
            <p className="modal-success-sub">Revisaremos tu postulación y te contactaremos pronto.</p>
            <button className="modal-success-close" onClick={onClose}>Cerrar</button>
          </div>
        ) : !predicted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0 0.5rem' }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: '1.3rem', color: 'var(--text)', marginBottom: '0.5rem' }}>Primero, una predicción</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 300, maxWidth: 320, margin: '0 auto 1.5rem', lineHeight: 1.55 }}>
              Inscribirse parte por El Reto: predice el experimento y tu respuesta queda registrada para la ceremonia.
            </p>
            <button
              type="button"
              className="iypt-btn iypt-btn-primary"
              onClick={() => { onClose(); document.getElementById('reto')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Ir a la predicción ↑
            </button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="modal-form">
            <div className="modal-grid">
              {FIELDS.map(f => (
                <label key={f.name} className={`modal-field${f.span === 2 ? ' modal-field--full' : ''}`}>
                  <span className="modal-label">{f.label}</span>
                  <input
                    name={f.name}
                    type={f.type}
                    required
                    autoComplete={f.autoComplete}
                    className="modal-input"
                  />
                </label>
              ))}
            </div>

            {error && <p className="modal-error">{error}</p>}

            <Button type="submit" disabled={loading} className="modal-submit">
              {loading ? 'Enviando…' : 'Enviar inscripción'}
            </Button>
          </form>
        )}
      </div>

      <style jsx global>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(10, 18, 30, 0.45);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: modal-fade 0.2s ease;
        }
        @keyframes modal-fade {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .modal-panel {
          width: 100%;
          max-width: 520px;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 12px;
          box-shadow: 0 24px 64px rgba(10, 18, 30, 0.18), 0 4px 16px rgba(10, 18, 30, 0.08);
          padding: 2rem 2rem 1.75rem;
          animation: modal-up 0.22s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes modal-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: none; }
        }
        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .modal-eyebrow {
          font-family: var(--mono);
          font-size: 0.6rem;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--text-faint);
          margin-bottom: 0.35rem;
        }
        .modal-title {
          font-family: var(--serif);
          font-size: 1.6rem;
          font-weight: 400;
          letter-spacing: -0.5px;
          color: var(--text);
          line-height: 1.1;
        }
        .modal-close {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: none;
          color: var(--text-tertiary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.15s, color 0.15s, background 0.15s;
          margin-top: 2px;
        }
        .modal-close:hover {
          border-color: var(--text-tertiary);
          color: var(--text);
          background: var(--bg-warm);
        }
        .modal-divider {
          height: 1px;
          background: var(--border-light);
          margin: 1.25rem 0;
        }
        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.875rem;
        }
        .modal-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .modal-field--full {
          grid-column: 1 / -1;
        }
        .modal-label {
          font-family: var(--mono);
          font-size: 0.58rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--text-tertiary);
          font-weight: 400;
        }
        .modal-input {
          font-family: var(--sans);
          font-size: 0.875rem;
          font-weight: 400;
          color: var(--text);
          background: var(--bg-warm);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 0.6rem 0.75rem;
          transition: border-color 0.15s, box-shadow 0.15s;
          outline: none;
          width: 100%;
        }
        .modal-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(26, 58, 92, 0.08);
          background: #fff;
        }
        .modal-input::placeholder {
          color: var(--text-faint);
        }
        .modal-submit {
          width: 100%;
          font-size: 0.875rem !important;
          font-weight: 500 !important;
        }
        .modal-error {
          font-family: var(--sans);
          font-size: 0.8rem;
          color: #b91c1c;
          text-align: center;
        }
        .modal-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem 0 0.5rem;
          gap: 0.5rem;
          text-align: center;
        }
        .modal-success-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.1);
          color: #16a34a;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.25rem;
        }
        .modal-success-title {
          font-family: var(--serif);
          font-size: 1.4rem;
          font-weight: 400;
          color: var(--text);
        }
        .modal-success-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 300;
          line-height: 1.5;
          max-width: 320px;
          margin-bottom: 0.75rem;
        }
        .modal-success-close {
          font-family: var(--sans);
          font-size: 0.8rem;
          color: var(--text-tertiary);
          background: none;
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 0.45rem 1.25rem;
          cursor: pointer;
          transition: border-color 0.15s, color 0.15s;
        }
        .modal-success-close:hover {
          border-color: var(--text-tertiary);
          color: var(--text);
        }
        @media (max-width: 560px) {
          .modal-panel {
            padding: 1.5rem 1.25rem 1.25rem;
          }
          .modal-grid {
            grid-template-columns: 1fr;
          }
          .modal-field--full {
            grid-column: 1;
          }
        }
      `}</style>
    </div>
  );
}
