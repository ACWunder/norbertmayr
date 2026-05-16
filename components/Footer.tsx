import Link from 'next/link';
import { Logo } from './Logo';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-ink/10 bg-ink text-wool">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sage via-brass to-terracotta opacity-80"
      />
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo tone="wool" />
            <p className="serif-display mt-8 max-w-md text-[1.3rem] leading-snug text-wool">
              „{site.slogan}"
            </p>
            <p className="mt-3 font-sans text-sm text-wool/60">Seit 1916 · 3. Generation</p>
          </div>

          <div>
            <h3 className="eyebrow text-wool/60">Kontakt</h3>
            <ul className="mt-4 space-y-2 font-sans text-sm text-wool/85">
              <li>
                <a href={site.phoneHref} className="hover:text-brass">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="hover:text-brass">
                  {site.email}
                </a>
              </li>
              <li className="pt-2 text-wool/70">{site.address.street}</li>
              <li className="text-wool/70">
                {site.address.postalCode} {site.address.city}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-wool/60">Öffnungszeiten</h3>
            <ul className="mt-4 space-y-2 font-sans text-sm text-wool/85">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="block text-wool/60">{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-wool/15 pt-8 text-xs text-wool/55 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Norbert Mayr · Tapezierermeisterbetrieb</p>
          <nav aria-label="Rechtliches">
            <ul className="flex gap-6">
              <li>
                <Link href="/impressum" className="hover:text-brass">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="hover:text-brass">
                  Datenschutz
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
