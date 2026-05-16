import Image from 'next/image';
import Link from 'next/link';

type Props = {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export function ServiceTile({ href, eyebrow, title, description, image, alt }: Props) {
  return (
    <Link
      href={href}
      className="group relative block bg-wool-warm transition-colors hover:bg-clay"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-[2px] bg-terracotta/0 transition-colors duration-500 group-hover:bg-terracotta/80"
      />
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-ink/10 transition-opacity duration-500 group-hover:bg-ink/0" />
      </div>
      <div className="p-6 md:p-7">
        <p className="eyebrow text-terracotta">{eyebrow}</p>
        <h3 className="serif-display mt-3 text-2xl text-ink">{title}</h3>
        <p className="mt-3 font-sans text-sm leading-relaxed text-ink/70">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm text-sage transition-all group-hover:gap-3 group-hover:text-terracotta">
          Mehr erfahren <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
