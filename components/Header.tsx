'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { nav, site } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-ink/10 bg-wool/95 backdrop-blur' : 'border-transparent bg-wool/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-page flex items-center justify-between py-5 md:py-6">
        <Logo />
        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative font-sans text-sm tracking-wide transition-colors ${
                      active ? 'text-sage' : 'text-ink hover:text-sage'
                    }`}
                  >
                    {item.label}
                    {active && <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-sage" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden items-center gap-6 md:flex">
          <a
            href={site.phoneHref}
            className="group font-sans text-sm tracking-wide text-ink transition-colors hover:text-terracotta"
            aria-label={`Anrufen: ${site.phoneDisplay}`}
          >
            <span className="text-brass transition-colors group-hover:text-terracotta">☎</span>&nbsp; {site.phoneDisplay}
          </a>
        </div>
        <button
          type="button"
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 right-2 top-3 h-px bg-ink transition-transform duration-300 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`absolute left-2 right-2 top-5 h-px bg-ink transition-opacity duration-300 ${
              open ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute left-2 right-2 top-7 h-px bg-ink transition-transform duration-300 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden ${open ? 'block' : 'hidden'} border-t border-ink/10 bg-wool`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobilnavigation" className="container-page py-6">
          <ul className="flex flex-col gap-5">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`serif-display block text-2xl ${active ? 'text-sage' : 'text-ink'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 border-t border-ink/10 pt-6">
            <a href={site.phoneHref} className="font-sans text-base text-ink">
              <span className="text-brass">☎</span>&nbsp; {site.phoneDisplay}
            </a>
            <p className="mt-2 text-sm text-ink/70">{site.hoursShort}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
