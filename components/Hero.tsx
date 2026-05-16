'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, 90]);
  const yText = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, -20]);

  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      if (x >= 0 && y >= 0 && x <= 100 && y <= 100) setPointer({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduce]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-ink text-wool">
      <motion.div style={{ y: yImage }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="/images/polstermoebel/pm-09i-fauteuil-nachher.jpeg"
          alt="Restaurierter Fauteuil mit edlem Bezugsstoff aus der Werkstatt Mayr"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/40 to-ink/80" />
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background:
              'linear-gradient(135deg, rgba(75,93,78,0.20) 0%, transparent 45%, rgba(176,87,61,0.18) 100%)',
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 transition-[background] duration-300"
          style={{
            background: `radial-gradient(700px circle at ${pointer.x}% ${pointer.y}%, rgba(176,87,61,0.28), transparent 60%)`,
          }}
        />
      </motion.div>

      <div className="container-page relative flex min-h-[88vh] flex-col justify-end pb-20 pt-40 md:min-h-[92vh] md:pb-28 md:pt-48">
        <motion.div style={{ y: yText }}>
          <p className="eyebrow text-brass">Wien · Brunnengasse 35 · Ottakring</p>
          <h1 className="serif-display mt-6 max-w-4xl text-5xl leading-[1.02] text-wool md:text-7xl lg:text-[5.5rem]">
            Seit{' '}
            <span className="italic text-terracotta-tint">1916</span>
            <br className="hidden md:block" />
            <span className="md:ml-0"> restaurieren </span>
            wir, was&nbsp;andere wegwerfen.
          </h1>
          <div className="mt-10 flex items-center gap-2">
            <span className="h-px w-12 bg-brass" />
            <span className="h-px w-4 bg-terracotta" />
          </div>
          <p className="mt-8 max-w-xl font-sans text-[1.05rem] leading-relaxed text-wool/85">
            Norbert Mayr ist Tapezierermeister in dritter Generation. Polstermöbel, Vorhänge nach Maß, Tapezieren und
            Bodenbeläge — handwerklich präzise, individuell, mit Liebe zum Detail.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/kontakt" className="btn-primary border-brass bg-brass text-ink hover:bg-wool hover:border-wool">
              Termin vereinbaren <span aria-hidden>→</span>
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-3 border border-wool/40 px-6 py-3 font-sans text-sm tracking-wide text-wool transition-colors hover:border-wool hover:bg-wool/10"
            >
              <span aria-hidden className="text-brass">☎</span> {site.phoneDisplay}
            </a>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-wool/15 pt-6 text-xs uppercase tracking-wider2 text-wool/65">
          <span>109 Jahre Tradition</span>
          <span className="hidden h-px w-6 bg-wool/30 md:block" />
          <span>3. Generation</span>
          <span className="hidden h-px w-6 bg-wool/30 md:block" />
          <span>Wiener Kunsthandwerk</span>
          <span className="hidden h-px w-6 bg-wool/30 md:block" />
          <span>Restaurieren statt wegwerfen</span>
        </div>
      </div>
    </section>
  );
}
