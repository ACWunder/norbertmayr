import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { team } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Über uns — drei Generationen, 109 Jahre Handwerk',
  description:
    'Norbert Mayr führt den Tapezierermeisterbetrieb in dritter Generation seit 1916. Geschichte, Team, Auszeichnungen und das, was uns ausmacht.',
};

const milestones = [
  {
    year: '1916',
    title: 'Gründung',
    text: 'Die erste Generation Mayr eröffnet den Tapezierermeisterbetrieb in Wien. Polstermöbel, Vorhänge, Tapezieren — von Anfang an ein klassisches Wiener Handwerksgeschäft.',
  },
  {
    year: '1950er',
    title: 'Zweite Generation',
    text: 'Der Betrieb geht in die zweite Generation über. Wiederaufbau-Jahre, in denen Restaurierung wichtiger ist als Neukauf — eine Haltung, die uns bis heute prägt.',
  },
  {
    year: '1975',
    title: 'Harald Honeder kommt ins Team',
    text: 'Tapezierermeister Harald Honeder beginnt im Betrieb — und ist bis heute dabei. Sonnenschutz und Bodenbelagsarbeiten sind sein Spezialgebiet.',
  },
  {
    year: '1988',
    title: 'René Vacek kommt ins Team',
    text: 'Tapezierer-Facharbeiter René Vacek verstärkt das Team. Sein Spezialgebiet: Malerei und auch sehr aufwendige, handbemalte Tapeten.',
  },
  {
    year: 'Heute',
    title: 'Dritte Generation',
    text: 'Norbert Mayr — einst jüngster Tapezierermeister von Wien — führt den Betrieb. Sein Hauptaugenmerk: die individuelle, detailgetreue, stilgerechte Renovierung von Polstermöbeln.',
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Über uns"
        title={<>Drei Generationen.<br />109 Jahre.<br /><span className="italic text-sage">Ein</span> Handwerk.</>}
        intro="„Wir sind ein Handwerksbetrieb in der dritten Generation – und das ist unser Markenzeichen. Wir verstehen unter Tradition die Weitergabe von Freude und Perfektion an unserer Arbeit.“"
      />

      {/* Werkstatt-Bild */}
      <section className="bg-wool">
        <div className="container-page">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src="/images/werkstatt/portal-brunnengasse.jpeg"
                alt="Geschäftsportal des Tapezierermeisterbetriebs Mayr in der Brunnengasse 35, Wien"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-wool py-28 md:py-36">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Geschichte"
              title="Von 1916 bis heute."
              intro="Ein Familienbetrieb, der die Jahrzehnte überdauert hat — weil sich Handwerk nicht beeilen lässt."
            />
          </Reveal>
          <div className="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-12">
            {milestones.map((m, i) => {
              const accents = [
                { border: 'border-terracotta/50', year: 'text-terracotta' },
                { border: 'border-sage/50', year: 'text-sage' },
                { border: 'border-brass/70', year: 'text-brass-dark' },
              ];
              const a = accents[i % accents.length];
              return (
                <Reveal key={m.year} delay={0.05 * i} className="md:col-span-6">
                  <div className={`border-l-2 ${a.border} pl-8`}>
                    <p className={`serif-display text-[2.8rem] leading-none ${a.year}`}>{m.year}</p>
                    <h3 className="serif-display mt-4 text-2xl text-ink">{m.title}</h3>
                    <p className="mt-3 max-w-prose font-sans text-[0.98rem] leading-relaxed text-ink/75">{m.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-wool-warm py-28 md:py-36">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Team" title="Die Menschen hinter der Werkstatt." />
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {team.map((p, i) => (
              <Reveal key={p.name} delay={0.05 * i}>
                <figure className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-sand">
                    <Image
                      src={p.image}
                      alt={`Porträt von ${p.name}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="mt-5">
                    <p className="serif-display text-2xl text-ink">{p.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider2 text-sage">{p.role}</p>
                    <p className="mt-4 font-sans text-sm leading-relaxed text-ink/75">{p.bio}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Auszeichnung */}
      <section className="bg-ink py-24 text-wool">
        <div className="container-page grid items-center gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="aspect-square max-w-xs border border-brass/40 p-12">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="serif-display text-5xl leading-none text-brass">PWK</p>
                <div className="mt-4 h-px w-12 bg-brass/60" />
                <p className="mt-4 text-[0.65rem] uppercase tracking-wider2 text-wool/80">
                  Plattform<br />Wiener<br />Kunsthandwerk
                </p>
                <p className="mt-6 text-[0.6rem] uppercase tracking-wider2 text-wool/40">Zertifikat (Platzhalter)</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <p className="eyebrow text-brass">Auszeichnung</p>
            <h2 className="serif-display mt-4 text-4xl leading-tight text-wool md:text-5xl">
              Mitglied der Plattform Wiener Kunsthandwerk.
            </h2>
            <p className="mt-6 max-w-prose font-sans text-[1.02rem] leading-relaxed text-wool/80">
              Die Plattform Wiener Kunsthandwerk vereint Betriebe, die das traditionelle Wiener Handwerk in höchster
              Qualität pflegen. Die Mitgliedschaft ist eine Verpflichtung — gegenüber Material, Technik und Kund:innen.
            </p>
            <p className="mt-4 text-xs uppercase tracking-wider2 text-wool/50">
              Hier kommt das offizielle Zertifikat-Bildmaterial
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
