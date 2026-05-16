'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';

type Item = { src: string; alt: string; category?: string; tag?: string };

export function GalleryGrid({ images, filters }: { images: Item[]; filters?: string[] }) {
  const [active, setActive] = useState<string>('Alle');
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const visible = active === 'Alle' ? images : images.filter((i) => i.category === active);

  const close = useCallback(() => setOpenIdx(null), []);
  const next = useCallback(
    () => setOpenIdx((i) => (i === null ? null : (i + 1) % visible.length)),
    [visible.length],
  );
  const prev = useCallback(
    () => setOpenIdx((i) => (i === null ? null : (i - 1 + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openIdx, close, next, prev]);

  useEffect(() => {
    if (openIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [openIdx]);

  return (
    <>
      {filters && filters.length > 1 && (
        <div className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-ink/10 pb-6">
          <span className="eyebrow">Filter:</span>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`text-sm tracking-wide transition-colors ${
                active === f ? 'text-sage' : 'text-ink/60 hover:text-ink'
              }`}
            >
              {f}
              {active === f && <span aria-hidden className="ml-2 inline-block h-px w-6 align-middle bg-sage" />}
            </button>
          ))}
        </div>
      )}

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setOpenIdx(i)}
              className="group relative block w-full overflow-hidden bg-ink-soft/10"
              aria-label={`Bild öffnen: ${img.alt}`}
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                {img.tag && (
                  <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 text-[0.6rem] uppercase tracking-wider2 text-brass">
                    {img.tag}
                  </span>
                )}
              </div>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 md:p-10"
            onClick={close}
          >
            <button
              type="button"
              aria-label="Schließen"
              onClick={close}
              className="absolute right-6 top-6 text-wool/80 transition-colors hover:text-brass"
            >
              <span className="serif-display text-3xl leading-none">×</span>
            </button>

            <button
              type="button"
              aria-label="Vorheriges Bild"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-4 text-wool/70 transition-colors hover:text-brass md:left-8"
            >
              <span className="serif-display text-3xl leading-none">‹</span>
            </button>
            <button
              type="button"
              aria-label="Nächstes Bild"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-4 text-wool/70 transition-colors hover:text-brass md:right-8"
            >
              <span className="serif-display text-3xl leading-none">›</span>
            </button>

            <motion.figure
              key={visible[openIdx].src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
            >
              <div className="relative h-[70vh] w-full">
                <Image
                  src={visible[openIdx].src}
                  alt={visible[openIdx].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                  quality={90}
                />
              </div>
              <figcaption className="mt-6 max-w-2xl text-center font-sans text-sm text-wool/80">
                {visible[openIdx].alt}
                {visible[openIdx].tag && (
                  <span className="ml-3 text-xs uppercase tracking-wider2 text-brass">{visible[openIdx].tag}</span>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
