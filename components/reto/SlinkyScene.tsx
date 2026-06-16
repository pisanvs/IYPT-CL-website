'use client';

interface Props {
  phase: number;   // 0 hanging → 1 collapsed
  dark?: boolean;  // reveal beat uses dark bg
}

const COILS = 14;

export default function SlinkyScene({ phase, dark = false }: Props) {
  const topY = 40 + phase * 180;          // top falls toward the (fixed) bottom
  const bottomY = 230;                    // bottom stays put until collapse completes
  const stroke = dark ? '#9cc1e6' : '#1a3a5c';
  const coils = Array.from({ length: COILS }, (_, i) => {
    const t = i / (COILS - 1);
    const y = topY + (bottomY - topY) * t;
    return y;
  });
  return (
    <svg viewBox="0 0 200 280" width="100%" height="100%" style={{ maxHeight: '60vh' }} aria-hidden>
      {/* hand / release point */}
      <circle cx="100" cy="34" r="4" fill={stroke} opacity={phase < 0.05 ? 0.9 : 0.2} />
      {coils.map((y, i) => (
        <ellipse key={i} cx="100" cy={y} rx="34" ry="5" fill="none" stroke={stroke} strokeWidth="2" opacity={0.85} />
      ))}
      {/* fixed bottom marker */}
      <ellipse cx="100" cy={bottomY} rx="38" ry="6" fill="none" stroke={dark ? '#bcd6ef' : '#2a5a8c'} strokeWidth="3" />
    </svg>
  );
}
