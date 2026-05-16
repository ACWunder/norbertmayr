import type { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
};

export function PageHero({ eyebrow, title, intro }: Props) {
  return (
    <section className="bg-wool pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="container-page max-w-4xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="serif-display mt-5 text-5xl leading-[1.05] text-ink md:text-7xl">{title}</h1>
        <div className="mt-7 flex items-center gap-2">
          <span className="h-px w-12 bg-sage/70" />
          <span className="h-px w-4 bg-terracotta" />
        </div>
        {intro && <p className="mt-7 max-w-prose font-sans text-[1.05rem] leading-relaxed text-ink/75">{intro}</p>}
      </div>
    </section>
  );
}
