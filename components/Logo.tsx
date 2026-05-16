import Link from 'next/link';

export function Logo({ tone = 'ink' }: { tone?: 'ink' | 'wool' }) {
  const main = tone === 'wool' ? 'text-wool' : 'text-ink';
  const sub = tone === 'wool' ? 'text-wool/70' : 'text-ink/65';
  const line = tone === 'wool' ? 'bg-wool/40' : 'bg-ink/25';
  return (
    <Link href="/" aria-label="Norbert Mayr — Startseite" className="group inline-block">
      <span className={`serif-display block text-[1.35rem] leading-none md:text-[1.55rem] ${main}`}>
        Norbert Mayr
      </span>
      <span className={`mt-1.5 block h-px w-10 transition-all duration-500 group-hover:w-16 ${line}`} />
      <span className={`mt-1.5 block font-sans text-[0.62rem] uppercase tracking-wider2 ${sub}`}>
        Tapezierermeister · Wien · seit 1916
      </span>
    </Link>
  );
}
