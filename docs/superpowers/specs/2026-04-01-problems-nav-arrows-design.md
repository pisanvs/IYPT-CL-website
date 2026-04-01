# Problems Section Navigation Arrows — Design Spec

**Date:** 2026-04-01  
**Feature:** Up/Down arrow navigation in bottom-left during problems scroll experience

## Overview

Add directional arrow buttons in the bottom-left corner that allow users to navigate to the previous/next problem while scrolling through the problems section. Arrows fade in/out with the same visibility logic as the existing nav dots.

## Architecture

### Component: `ProblemsNavArrows`

**Location:** `components/problems/ProblemsNavArrows.tsx`

**Props:**
- `activeIndex: number` — current problem index (0-based)
- `count: number` — total number of problems
- `visible: boolean` — whether nav UI should be visible (from `useProblemsScroll`)
- `onPrev: () => void` — callback when up arrow clicked
- `onNext: () => void` — callback when down arrow clicked

**Styling:**
- Fixed position: `bottom: 2rem; left: 2rem`
- Two stacked pill-shaped buttons
- Icons: ▲ (up/prev) and ▼ (down/next)
- Glass morphism background (`rgba(255,255,255,0.75)` with `backdrop-filter: blur(28px)`)
- Match visual language of existing nav dots and problem cards
- Fade in/out: opacity 0 → 1 with 0.4s transition (same as nav dots)

**States:**
- Up button disabled and dimmed when `activeIndex === 0`
- Down button disabled and dimmed when `activeIndex === count - 1`
- Active buttons have hover effects and cursor pointer

### Integration: `ProblemsSection`

In `components/sections/ProblemsSection.tsx`:

1. Extend `handleDotClick` logic or create `handlePrev` / `handleNext` helpers that call `handleDotClick` with `activeIndex - 1` / `activeIndex + 1`
2. Pass `activeIndex`, `count`, `navVisible`, `onPrev`, `onNext` to new `<ProblemsNavArrows />` component
3. Render component before the existing `<ProblemsNavDots />` at the same level

## Data Flow

```
ProblemsSection
├── useProblemsScroll(scrollRef, PROBLEMS.length)
│   └── Returns: { activeIndex, navVisible }
├── handleDotClick(idx) [existing]
├── handlePrev = () => handleDotClick(activeIndex - 1)
├── handleNext = () => handleDotClick(activeIndex + 1)
├── ProblemsNavArrows
│   ├── activeIndex
│   ├── visible (navVisible)
│   ├── onPrev={handlePrev}
│   └── onNext={handleNext}
└── ProblemsNavDots [existing]
```

## Styling Details

**CSS Addition** in `app/globals.css`:

```css
/* ═══ PROBLEMS NAV ARROWS (fixed position — cannot use Tailwind) ═══ */
.problems-nav-arrows {
  position: fixed;
  left: 2rem;
  bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  z-index: 100;
  opacity: 0;
  transition: opacity 0.4s;
}

.problems-nav-arrows.visible {
  opacity: 1;
}

.problems-nav-arrow {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text);
}

.problems-nav-arrow:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.problems-nav-arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .problems-nav-arrows {
    left: 1rem;
    bottom: 1rem;
  }
}
```

## Testing

- Verify arrows appear when scrolling into problems section (when `visible` is true)
- Verify arrows disappear when scrolling out of problems section
- Test prev/next navigation scrolls to correct problem
- Test disabled states at first and last problem
- Test hover states and interactions
- Mobile responsive (adjust positioning for smaller screens)

## Success Criteria

✓ Arrows appear in bottom-left during problems scroll  
✓ Arrows fade in/out with `navVisible`  
✓ Up/down navigation works smoothly  
✓ Disabled states prevent navigation beyond bounds  
✓ Visual consistency with existing nav dots  
✓ No accessibility issues  
