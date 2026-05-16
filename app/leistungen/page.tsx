import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Leistungen — Polstermöbel, Tapezieren, Vorhänge, Boden',
  description:
    'Polstermöbel restaurieren, Tapezieren & Malerei, Vorhänge nach Maß, Bodenbeläge und Sonnenschutz. Vier Gewerke, ein Handwerk — Tapezierermeister Norbert Mayr, Wien.',
};

const sections = [
  {
    id: 'polstermoebel',
    eyebrow: 'Hauptfokus',
    title: 'Polstermöbel restaurieren',
    lede:
      'Hauptaugenmerk unserer Arbeit. Vom Biedermeier-Fauteuil bis zur Designer-Bank — wir bauen das Gestell neu auf, erneuern Federung und Polsterung mit klassischen Materialien und beziehen das Möbel mit dem Stoff Ihrer Wahl.',
    points: [
      'Gestellüberarbeitung (Leim, Verstärkungen, Beizen, Polieren)',
      'Federung & Polsterung — Sprungfedern, Rosshaar, Jute, klassischer Aufbau',
      'Bezugsstoffe aus unserer Musterkollektion oder beigestellt',
      'Detailarbeiten — Paspeln, Knöpfe, Zierborten, handgesetzte Nähte',
    ],
    image: '/images/polstermoebel/pm-09f-bezug-anbringen-04.jpeg',
    alt: 'Detailarbeit beim Anbringen eines Bezugsstoffs',
  },
  {
    id: 'tapezieren-malerei',
    eyebrow: 'Wandarbeiten',
    title: 'Tapezieren & Malerei',
    lede:
      'Wir verarbeiten sowohl einfache als auch sehr spezielle, handbemalte Tapeten. Diese erfordern spezielles Fachwissen und besondere Sorgfalt bei der Verarbeitung. Ergänzend klassische Malerarbeiten.',
    points: [
      'Wand- und Deckentapeten — Papier, Vlies, textil',
      'Handbemalte Tapeten (Bestellung über unser Fachgeschäft möglich)',
      'Klassische Malerarbeiten, Akzentwände, Lasuren',
      'Vorbereitung des Untergrunds, Spachtelung, Reparatur',
    ],
    image: '/images/tapeten/tap-05-handbemalt-wand.jpeg',
    alt: 'Handbemalte Tapete an einer Wand fachgerecht verarbeitet',
  },
  {
    id: 'vorhaenge-dekorationen',
    eyebrow: 'Maßanfertigung',
    title: 'Vorhänge & Dekorationen',
    lede:
      'Frau Ingeborg Mayr näht Vorhänge nach Maß. Wir beraten zur Stoffwahl, zum Schnitt und zur Aufhängung — von der schlichten Schiebegardine bis zum aufwendigen Salonvorhang.',
    points: [
      'Vorhänge und Übergardinen nach Maß',
      'Schnitt-, Stoff- und Aufhängungsberatung im Geschäft',
      'Stoffe aus Musterbüchern führender europäischer Stoffhäuser',
      'Auf Wunsch eigene Stoffe beigestellt',
    ],
    image: '/images/vorhaenge/vh-02-vorhang-schlafzimmer.jpeg',
    alt: 'Vorhang nach Maß in einem Schlafzimmer',
  },
  {
    id: 'boden-sonnenschutz',
    eyebrow: 'Wohnraum',
    title: 'Bodenbeläge & Sonnenschutz',
    lede:
      'Parkettböden, Laminatböden, PVC-Beläge, Teppichböden — fachgerecht verlegt. Dazu Jalousien, Rollos, Plissees und Außenraffstores nach Maß.',
    points: [
      'Parkett, Laminat, Vinyl, Teppichboden',
      'Untergrundvorbereitung, Spachtelung, Sockelleisten',
      'Jalousien & Rollos (Innen- und Außenmontage)',
      'Plissees, Vertikallamellen, Außenraffstores',
    ],
    image: '/images/boden/bd-03-parkett-raum.jpeg',
    alt: 'Frisch verlegter Parkettboden in einem Wohnraum',
  },
];

export default function LeistungenPage() {
  return (
    <>
      <PageHero
        eyebrow="Leistungen"
        title={<>Vier Gewerke, ein&nbsp;Handwerk.</>}
        intro="Hauptaugenmerk unserer Arbeit liegt seit über 100 Jahren auf der Restaurierung von Polstermöbeln. Tapezieren, Vorhänge nähen und das Verlegen von Bodenbelägen runden unser Angebot für Ihr gemütliches Zuhause ab."
      />

      <nav aria-label="Leistungen-Schnellnavigation" className="border-y border-ink/10 bg-wool-warm">
        <div className="container-page">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4 text-xs uppercase tracking-wider2 text-ink/70">
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={`#${s.id}`} className="hover:text-sage">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {sections.map((s, i) => {
        const tones = [
          { bg: 'bg-wool', eyebrow: 'text-terracotta', line: 'bg-terracotta/70', bullet: 'text-terracotta' },
          { bg: 'bg-clay', eyebrow: 'text-sage-dark', line: 'bg-sage/70', bullet: 'text-sage' },
          { bg: 'bg-wool-warm', eyebrow: 'text-brass-dark', line: 'bg-brass/70', bullet: 'text-brass-dark' },
          { bg: 'bg-sage-tint', eyebrow: 'text-sage-dark', line: 'bg-sage/70', bullet: 'text-sage' },
        ];
        const t = tones[i % tones.length];
        return (
          <section key={s.id} id={s.id} className={`scroll-mt-24 py-24 md:py-32 ${t.bg}`}>
            <div className="container-page grid items-center gap-12 md:grid-cols-12">
              <Reveal className={`md:col-span-6 ${i % 2 === 0 ? '' : 'md:order-2'}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1} className="md:col-span-6">
                <p className={`eyebrow ${t.eyebrow}`}>{s.eyebrow}</p>
                <h2 className="serif-display mt-4 text-4xl leading-[1.05] text-ink md:text-5xl">{s.title}</h2>
                <div className={`mt-6 h-px w-12 ${t.line}`} />
                <p className="mt-6 max-w-prose font-sans text-[1.02rem] leading-relaxed text-ink/80">{s.lede}</p>
                <ul className="mt-8 space-y-3 font-sans text-[0.98rem] text-ink/80">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-baseline gap-3">
                      <span aria-hidden className={t.bullet}>—</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <Link href="/kontakt" className="btn-ghost">
                    Anfrage stellen <span aria-hidden>→</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="bg-ink py-20 text-wool">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-brass">Persönliche Beratung</p>
            <h2 className="serif-display mt-3 text-3xl text-wool md:text-4xl">Bei uns berät der Chef noch selbst.</h2>
          </div>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-3 border border-brass/60 px-6 py-3 text-sm tracking-wide text-brass transition-colors hover:bg-brass hover:text-ink"
          >
            ☎ {site.phoneDisplay}
          </a>
        </div>
      </section>
    </>
  );
}
