import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';

// Left column: landscape then square  →  right column: square then landscape
// Natural aspect ratios preserved — no forced crops.
const COL_LEFT = [
  { src: '/iypt01.jpg',  alt: 'Physics Fight — presentación ante el jurado', w: 5184, h: 3456 },
  { src: '/iypt03.webp', alt: 'Debate científico entre equipos',              w: 692,  h: 692  },
];
const COL_RIGHT = [
  { src: '/iypt02.webp', alt: 'Equipo durante la competencia',          w: 1392, h: 1392 },
  { src: '/iypt04.jpg',  alt: 'Torneo Internacional de Jóvenes Físicos', w: 4032, h: 3024 },
];

function GalleryPhoto({ src, alt, w, h, sizes }: { src: string; alt: string; w: number; h: number; sizes: string }) {
  return (
    <div className="gallery-item" style={{ borderRadius: '10px', overflow: 'hidden', position: 'relative' }}>
      <Image
        src={src}
        alt={alt}
        width={w}
        height={h}
        sizes={sizes}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        className="gallery-img"
      />
      <div className="gallery-overlay">
        <span className="gallery-caption">{alt}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section style={{ padding: '6rem clamp(1.5rem, 4vw, 3rem)', position: 'relative', zIndex: 20 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader label="Fotografías" title="El torneo en imágenes" />

        <div
          className="masonry-wrap"
          style={{ marginTop: '3rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
        >
          {/* Left column */}
          <div className="masonry-col" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {COL_LEFT.map(p => (
              <GalleryPhoto key={p.src} {...p} sizes="(max-width: 640px) 100vw, 50vw" />
            ))}
          </div>

          {/* Right column */}
          <div className="masonry-col" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {COL_RIGHT.map(p => (
              <GalleryPhoto key={p.src} {...p} sizes="(max-width: 640px) 100vw, 50vw" />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .gallery-item {
          cursor: pointer;
        }
        .gallery-img {
          transition: transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .gallery-item:hover .gallery-img {
          transform: scale(1.04);
        }
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 30, 48, 0.6) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: flex-end;
          padding: 1rem 1.25rem;
        }
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
        }
        .gallery-caption {
          font-family: var(--sans);
          font-size: 0.75rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.88);
          letter-spacing: 0.2px;
          line-height: 1.4;
        }
        @media (max-width: 640px) {
          .masonry-wrap {
            flex-direction: column !important;
          }
        }
      `}</style>
    </section>
  );
}
