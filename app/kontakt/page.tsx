import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt — Brunnengasse 35, 1160 Wien',
  description:
    'Werkstatt und Geschäft in der Brunnengasse 35, 1160 Wien. Telefon +43 1 492 08 34. Mo–Do 9–16, Fr 9–14. Anfragen über das Formular oder per Telefon.',
};

const bbox = '16.3320,48.2095,16.3430,48.2155';
const marker = `${site.geo.lat},${site.geo.lng}`;

export default function KontaktPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title={<>Wir freuen uns auf Ihre&nbsp;Anfrage.</>}
        intro="Rufen Sie an, schreiben Sie uns oder kommen Sie persönlich in der Brunnengasse vorbei. Der Chef berät selbst."
      />

      <section className="bg-wool py-20">
        <div className="container-page grid gap-16 md:grid-cols-12">
          {/* Kontaktdaten */}
          <Reveal className="md:col-span-5">
            <p className="eyebrow">So erreichen Sie uns</p>
            <h2 className="serif-display mt-4 text-3xl text-ink md:text-4xl">Direkt &amp; persönlich.</h2>

            <dl className="mt-10 space-y-8 font-sans text-[0.98rem] text-ink/80">
              <div>
                <dt className="text-xs uppercase tracking-wider2 text-sage">Telefon</dt>
                <dd className="mt-2">
                  <a href={site.phoneHref} className="serif-display text-2xl text-ink hover:text-sage">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider2 text-sage">E-Mail</dt>
                <dd className="mt-2">
                  <a href={site.emailHref} className="link-quiet underline">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider2 text-sage">Adresse</dt>
                <dd className="mt-2">
                  {site.address.street}<br />
                  {site.address.postalCode} {site.address.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider2 text-sage">Anfahrt</dt>
                <dd className="mt-2">{site.transport}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider2 text-sage">Öffnungszeiten</dt>
                <dd className="mt-2 space-y-1">
                  {site.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6 border-b border-ink/10 pb-1">
                      <span>{h.days}</span>
                      <span className="text-ink/65">{h.time}</span>
                    </div>
                  ))}
                  <p className="pt-3 text-xs text-ink/55">Gerne auch nach telefonischer Vereinbarung.</p>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Formular */}
          <Reveal delay={0.1} className="md:col-span-7">
            <div className="border border-ink/10 bg-wool-warm p-8 md:p-12">
              <h2 className="serif-display text-3xl text-ink">Anfrage schreiben</h2>
              <p className="mt-2 font-sans text-sm text-ink/65">
                Schildern Sie kurz Ihr Anliegen — wir melden uns innerhalb von zwei Werktagen.
              </p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Karte */}
      <section className="bg-wool pb-32">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Standort</p>
            <h2 className="serif-display mt-3 text-3xl text-ink md:text-4xl">
              Werkstatt &amp; Geschäft in der Brunnengasse 35.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 aspect-[16/9] overflow-hidden border border-ink/10">
              <iframe
                title="Karte: Brunnengasse 35, 1160 Wien"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${marker}`}
                className="h-full w-full"
                loading="lazy"
              />
            </div>
            <p className="mt-3 text-xs text-ink/55">
              Kartendaten ©{' '}
              <a
                href={`https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lng}#map=18/${site.geo.lat}/${site.geo.lng}`}
                target="_blank"
                rel="noreferrer"
                className="link-quiet underline"
              >
                OpenStreetMap-Mitwirkende
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
