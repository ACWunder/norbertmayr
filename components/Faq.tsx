'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Item = { q: string; a: string };

export function Faq({ items }: { items: Item[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <ul className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((item, i) => {
        const open = openIdx === i;
        return (
          <li key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-start justify-between gap-6 py-7 text-left transition-colors hover:text-sage"
            >
              <span className="serif-display text-xl text-ink md:text-[1.6rem] group-hover:text-sage">{item.q}</span>
              <span aria-hidden className="relative mt-3 inline-block h-3 w-3 shrink-0">
                <span className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-sage" />
                <span
                  className={`absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-sage transition-transform duration-500 ${
                    open ? 'rotate-90 scale-0' : ''
                  }`}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-prose pb-7 pr-12 font-sans text-[0.98rem] leading-relaxed text-ink/75">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
