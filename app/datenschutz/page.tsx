import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = { title: 'Datenschutz' };

export default function DatenschutzPage() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Datenschutz" />
      <section className="bg-wool pb-32">
        <div className="container-page max-w-2xl font-sans text-[0.98rem] leading-relaxed text-ink/80">
          <p className="rounded border border-ink/15 bg-wool-warm p-4 text-xs uppercase tracking-wider2 text-ink/55">
            Mockup-Platzhalter — vor Veröffentlichung durch eine vollständige, DSGVO-konforme Erklärung ersetzen.
          </p>
          <h2 className="serif-display mt-12 text-2xl text-ink">Verarbeitung Ihrer Daten</h2>
          <p className="mt-4">
            Wir verarbeiten personenbezogene Daten ausschließlich zur Beantwortung Ihrer Anfrage. Eine Weitergabe an
            Dritte erfolgt nicht. Details, Rechtsgrundlagen, Speicherdauer und Ihre Rechte werden hier ergänzt.
          </p>
        </div>
      </section>
    </>
  );
}
