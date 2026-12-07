'use client';

import Image from 'next/image';
import { useState, useRef, type KeyboardEvent, type TouchEvent } from 'react';

export type Slide = {
  src: string;
  title: string;
  caption: string;
  description: string;
};

export default function SpatialGallery({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const count = slides.length;

  function move(n: number) {
    if (count > 0) setCurrent(i => (i + n + count) % count);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (start.current === null) return;
    const x = e.changedTouches[0]?.clientX;
    const initial = start.current;
    start.current = null;
    if (x === undefined) return;
    const diff = x - initial;
    if (Math.abs(diff) > 50) move(diff > 0 ? -1 : 1);
  }

  if (!count) return null;
  const active = slides[current];

  return (
    <section className="spatial-gallery" aria-label="Regards sur l’univers PANAF" onKeyDown={handleKeyDown}>
      <div
        className="spatial-stage"
        onTouchStart={e => { start.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { start.current = null; }}
      >
        {slides.map((s, i) => {
          const offset = (i - current + count) % count;
          const pos = offset === 0 ? 'center' : offset === 1 ? 'right' : offset === count - 1 ? 'left' : 'hidden';
          return (
            <figure key={s.src} className={'spatial-slide ' + pos} aria-hidden={i !== current}>
              <Image src={s.src} alt={s.title} width={1400} height={900} sizes="(max-width:767px) 90vw, 70vw" unoptimized={s.src.endsWith('.svg')} />
              <figcaption>{s.caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <div className="spatial-info">
        <div aria-live="polite">
          <small>{String(current + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</small>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
        </div>
        <div className="spatial-controls">
          <button type="button" className="story-arrow" onClick={() => move(-1)} aria-label="Image précédente">←</button>
          <button type="button" className="story-arrow" onClick={() => move(1)} aria-label="Image suivante">→</button>
        </div>
      </div>
    </section>
  );
}
