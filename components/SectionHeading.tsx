import type { ReactNode } from 'react';

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, intro, align = 'left' }: Props) {
  const alignment = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="serif-display mt-4 text-4xl leading-[1.05] text-ink md:text-5xl">{title}</h2>
      <div className={`mt-5 h-px w-12 bg-sage/70 ${align === 'center' ? 'mx-auto' : ''}`} />
      {intro && <p className="mt-6 max-w-prose font-sans text-[1.02rem] leading-relaxed text-ink/75">{intro}</p>}
    </div>
  );
}
