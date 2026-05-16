import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceTile } from '@/components/ServiceTile';
import { Faq } from '@/components/Faq';
import { faqs, services, testimonials } from '@/lib/content';
import { site } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Philosophie */}
      <section className="relative isolate overflow-hidden bg-wool py-28 md:py-36">
        <div
          aria-hidden
          className="absolute -right-32 top-20 -z-10 h-72 w-72 rounded-full bg-terracotta/8 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -left-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-sage/10 blur-3xl"
        />
        <div className="container-page grid items-start gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-terracotta">Unsere Philosophie</p>
            <h2 className="serif-display mt-5 text-5xl leading-[1.05] text-ink md:text-6xl">
              Restaurieren statt{' '}
              <span className="italic text-terracotta">wegwerfen</span>.
            </h2>
            <div className="mt-6 flex items-center gap-2">
              <span className="h-px w-12 bg-sage/70" />
              <span className="h-px w-4 bg-terracotta" />
            </div>
          </Reveal>
          <Reveal className="md:col-span-7" delay={0.1}>
            <div className="space-y-6 font-sans text-[1.05rem] leading-relaxed text-ink/80">
              <p>
                Wir sind ein Handwerksbetrieb in der dritten Generation — seit 1916. Tradition heißt für uns nicht
                Stillstand, sondern die <em>Weitergabe von Freude und Perfektion an unserer Arbeit</em>.
              </p>
              <p>
                Wir sind bestrebt, eher das Bestehende zu erhalten als es voreilig durch Neues zu ersetzen. Wir legen
                großen Wert auf Nachhaltigkeit — nicht als Marketingbegriff, sondern als Selbstverständnis.
              </p>
              <p className="serif-display border-l-2 border-terracotta pl-6 text-2xl italic leading-snug text-sage md:text-[1.75rem]">
                „In unserem Betrieb kümmert sich der Chef um Ihre individuellen Anliegen höchst persönlich."
              </p>
              <p>
                <Link href="/ueber-uns" className="link-quiet underline">
                  Mehr über unsere Geschichte
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video */}
      <section className="bg-clay py-24 md:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-terracotta">Einblick in die Werkstatt</p>
            <h2 className="serif-display mt-4 text-3xl text-ink md:text-4xl">
              Wie ein Stück bei uns aussieht, wenn es fertig ist.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden border border-ink/10 shadow-sm">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube-nocookie.com/embed/OncYS7sxc-A?rel=0"
                title="Tapezierer Mayr — Werkstatt-Einblick"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leistungen */}
      <section className="bg-wool py-28 md:py-36">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Leistungen"
              title={<>Vier Gewerke — ein&nbsp;Handwerk.</>}
              intro="Hauptaugenmerk: die liebevolle Restaurierung von Polstermöbeln. Darüber hinaus alles, was ein gemütliches Zuhause braucht — Tapezieren, Vorhänge, Bodenbeläge."
            />
          </Reveal>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={0.05 * i}>
                <ServiceTile
                  href={`/leistungen#${s.slug}`}
                  eyebrow={s.eyebrow}
                  title={s.title}
                  description={s.description}
                  image={s.image}
                  alt={s.alt}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vorher / Nachher Teaser */}
      <section className="bg-ink py-28 text-wool md:py-36">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-brass">Galerie</p>
            <h2 className="serif-display mt-4 text-5xl leading-[1.05] text-wool md:text-6xl">
              Aus „kaputt" wird „kostbar".
            </h2>
            <div className="mt-6 h-px w-12 bg-brass" />
            <p className="mt-6 max-w-prose font-sans text-[1.02rem] leading-relaxed text-wool/80">
              Jedes Stück durchläuft mehrere Etappen — Gestell freilegen, Federung erneuern, Polster aufbauen, Bezug
              anbringen. Ein kompletter Restaurierungsprozess in der Werkstatt Mayr.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-16 grid gap-2 md:grid-cols-3">
            <BeforeAfterTile
              src="/images/polstermoebel/pm-09-fauteuil-vorher.jpeg"
              alt="Fauteuil im Ausgangszustand vor der Restaurierung"
              label="Vorher"
              tone="wool"
            />
            <BeforeAfterTile
              src="/images/polstermoebel/pm-09d-grundpolsterung.jpeg"
              alt="Fauteuil mit aufgebauter Grundpolsterung in Arbeit"
              label="In Arbeit"
              tone="brass"
            />
            <BeforeAfterTile
              src="/images/polstermoebel/pm-09i-fauteuil-nachher.jpeg"
              alt="Fertig restaurierter Fauteuil mit neuem Bezugsstoff"
              label="Nachher"
              tone="terracotta"
            />
          </Reveal>

          <div className="mt-14 flex justify-center">
            <Link
              href="/galerie"
              className="inline-flex items-center gap-3 border border-terracotta/70 bg-terracotta/10 px-6 py-3 text-sm tracking-wide text-wool transition-colors hover:bg-terracotta hover:text-wool"
            >
              Vollständige Galerie ansehen <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Senior-Service */}
      <section className="bg-clay py-24 md:py-28">
        <div className="container-page">
          <Reveal className="mx-auto grid max-w-4xl items-start gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow text-terracotta">Persönlicher Service</p>
              <h2 className="serif-display mt-4 text-3xl leading-tight text-ink md:text-4xl">
                Kleine Reparaturen für Seniorinnen und Senioren.
              </h2>
              <div className="mt-5 h-px w-12 bg-terracotta/60" />
            </div>
            <div className="md:col-span-7">
              <p className="font-sans text-[1.02rem] leading-relaxed text-ink/80">
                Als besonderen Service bieten wir für Seniorinnen und Senioren kleinere Reparaturarbeiten in Wohnung
                und Haus an — auch wenn es nur ein durchgesessenes Stuhlpolster oder ein loser Vorhanghaken ist. Rufen
                Sie uns einfach an, wir kommen vorbei.
              </p>
              <a
                href={site.phoneHref}
                className="mt-6 inline-flex items-center gap-3 font-sans text-sm tracking-wide text-terracotta hover:text-terracotta-dark"
              >
                <span aria-hidden>☎</span> {site.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Nachhaltigkeit — Restaurieren statt wegwerfen */}
      <section className="relative isolate overflow-hidden bg-sage py-28 text-wool md:py-36">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0px, transparent 40%), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.18) 0px, transparent 50%)',
          }}
        />
        <div className="container-page grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-wool/70">Nachhaltigkeit</p>
            <h2 className="serif-display mt-5 text-5xl leading-[1.05] text-wool md:text-6xl">
              Das Möbel,<br />das schon&nbsp;da&nbsp;ist,<br />ist immer das nachhaltigste.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 font-sans text-[1.05rem] leading-relaxed text-wool/85">
              <p>
                Ein restauriertes Polstermöbel hält oft länger als ein neu gekauftes — und behält dabei seine
                Geschichte. Wir arbeiten mit klassischen Materialien wie Rosshaar, Jute und Sprungfedern. Das ist
                aufwendiger als Schaumstoff. Es hält dafür Generationen.
              </p>
              <ul className="grid gap-3 pt-2 text-sm uppercase tracking-wider2">
                <li className="flex items-baseline gap-3"><span className="text-brass">—</span> Reparatur vor Ersatz</li>
                <li className="flex items-baseline gap-3"><span className="text-brass">—</span> Naturmaterialien wo möglich</li>
                <li className="flex items-baseline gap-3"><span className="text-brass">—</span> Auf Generationen ausgelegt</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-wool py-28 md:py-36">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Kundenstimmen" title="Was unsere Kund:innen sagen." align="center" />
            <p className="mx-auto mt-4 max-w-prose text-center text-xs uppercase tracking-wider2 text-ink/40">
              Platzhalter — hier kommen echte Google-Bewertungen
            </p>
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => {
              const accents = ['border-sage', 'border-terracotta', 'border-brass'];
              const marks = ['text-sage', 'text-terracotta', 'text-brass'];
              return (
                <Reveal key={t.name} delay={0.05 * i}>
                  <figure className={`flex h-full flex-col border-l-2 pl-6 ${accents[i % 3]}`}>
                    <span aria-hidden className={`serif-display -mt-2 mb-2 text-5xl leading-none ${marks[i % 3]}`}>
                      „
                    </span>
                    <blockquote className="serif-display text-[1.4rem] leading-snug text-ink">
                      {t.text}
                    </blockquote>
                    <figcaption className="mt-6 font-sans text-sm text-ink/65">
                      <span className="block font-medium text-ink">{t.name}</span>
                      <span>{t.location}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-wool-warm py-28 md:py-36">
        <div className="container-page grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Häufige Fragen</p>
            <h2 className="serif-display mt-4 text-4xl leading-tight text-ink md:text-5xl">
              Was Sie vor einem Auftrag wissen wollen.
            </h2>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-ink/70">
              Ihre Frage ist nicht dabei? Rufen Sie uns an — der Chef berät persönlich.
            </p>
            <a href={site.phoneHref} className="mt-5 inline-block text-sm text-sage hover:text-sage-dark">
              ☎ {site.phoneDisplay}
            </a>
          </Reveal>
          <Reveal className="md:col-span-8" delay={0.1}>
            <Faq items={[...faqs]} />
          </Reveal>
        </div>
      </section>

      {/* Standort SEO */}
      <section className="relative isolate overflow-hidden bg-wool py-24">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-terracotta/60 to-transparent"
        />
        <div className="container-page">
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <p className="eyebrow text-terracotta">Standort &amp; Einzugsgebiet</p>
              <h2 className="serif-display mt-4 text-3xl text-ink md:text-4xl">
                Tapezierermeister für Ottakring, Hernals, Neubau, Josefstadt — und ganz Wien.
              </h2>
              <p className="mt-6 font-sans text-[0.98rem] leading-relaxed text-ink/70">
                Unser Geschäft und unsere Werkstatt liegen in der Brunnengasse 35 im 16. Wiener Gemeindebezirk. Wir
                arbeiten für Kund:innen aus ganz Wien — von der Inneren Stadt bis Floridsdorf, von Hietzing bis
                Donaustadt. Auf Wunsch holen wir Ihre Möbel ab und liefern sie restauriert wieder zu Ihnen zurück.
              </p>
              <div className="mt-10">
                <Link href="/kontakt" className="btn-primary">
                  So finden Sie zu uns <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function BeforeAfterTile({
  src,
  alt,
  label,
  tone,
}: {
  src: string;
  alt: string;
  label: string;
  tone: 'wool' | 'brass' | 'terracotta';
}) {
  const toneClass = {
    wool: 'text-wool/85',
    brass: 'text-brass',
    terracotta: 'text-terracotta-tint',
  }[tone];
  const lineClass = {
    wool: 'bg-wool/30',
    brass: 'bg-brass/70',
    terracotta: 'bg-terracotta/80',
  }[tone];
  return (
    <figure className="group relative overflow-hidden bg-ink-soft">
      <div className="relative aspect-[4/5]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover opacity-95 transition-all duration-[1200ms] ease-out group-hover:scale-[1.03] group-hover:opacity-100"
        />
        <div className={`absolute inset-x-0 top-0 h-1 ${lineClass}`} />
      </div>
      <figcaption className="absolute bottom-0 left-0 right-0 flex items-baseline justify-between p-5">
        <span className={`text-xs uppercase tracking-wider2 ${toneClass}`}>{label}</span>
        <span className={`h-px w-10 ${lineClass}`} />
      </figcaption>
    </figure>
  );
}
