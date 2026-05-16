import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Impressum' };

export default function ImpressumPage() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Impressum" />
      <section className="bg-wool pb-32">
        <div className="container-page max-w-2xl font-sans text-[0.98rem] leading-relaxed text-ink/80">
          <p className="rounded border border-ink/15 bg-wool-warm p-4 text-xs uppercase tracking-wider2 text-ink/55">
            Mockup-Platzhalter — vor Veröffentlichung durch finale Impressums­angaben ersetzen.
          </p>
          <h2 className="serif-display mt-12 text-2xl text-ink">Angaben gem. § 5 ECG / § 24 MedienG</h2>
          <p className="mt-4">
            Norbert Mayr — Tapezierermeister<br />
            {site.address.street}<br />
            {site.address.postalCode} {site.address.city}, {site.address.country}
          </p>
          <p className="mt-4">
            Telefon: {site.phoneDisplay}<br />
            E-Mail: {site.email}
          </p>
          <p className="mt-8 text-sm text-ink/55">
            UID, Firmenbuchnummer, Aufsichtsbehörde, Berufsbezeichnung, Kammer­zugehörigkeit, anwendbare Rechts­vorschriften
            werden hier ergänzt.
          </p>
        </div>
      </section>
    </>
  );
}
