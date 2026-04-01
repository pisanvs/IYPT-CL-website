'use client';

interface Props {
  activeIndex: number;
  count: number;
  visible: boolean;
  onPrev: () => void;
  onNext: () => void;
}

export default function ProblemsNavArrows({ activeIndex, count, visible, onPrev, onNext }: Props) {
  return (
    <div className={`problems-nav-arrows ${visible ? 'visible' : ''}`}>
      <button
        className="problems-nav-arrow"
        onClick={onPrev}
        disabled={activeIndex === 0}
        aria-label="Previous problem"
      >
        ▲
      </button>
      <button
        className="problems-nav-arrow"
        onClick={onNext}
        disabled={activeIndex === count - 1}
        aria-label="Next problem"
      >
        ▼
      </button>
    </div>
  );
}
