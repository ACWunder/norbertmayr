import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { GalleryGrid } from '@/components/Lightbox';
import { galleryImages } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Galerie — Polstermöbel-Restaurierung, Tapeten, Vorhänge',
  description:
    'Vorher/Nachher: ein vollständiger Restaurierungsprozess in Bildern. Dazu Wandtapeten, Vorhänge, Sonnenschutz und Bodenbeläge aus der Werkstatt Mayr.',
};

const categories = ['Alle', 'Polstermöbel', 'Tapezieren', 'Vorhänge', 'Sonnenschutz', 'Bodenbeläge'];

export default function GaleriePage() {
  return (
    <>
      <PageHero
        eyebrow="Galerie"
        title={<>Vom Gestell zum Stück mit Geschichte.</>}
        intro="Eine vollständige Restaurierung eines Fauteuils — Schritt für Schritt. Plus Arbeitsbeispiele aus Tapezieren, Vorhängen, Sonnenschutz und Bodenarbeiten."
      />

      <section className="bg-wool pb-32 pt-8">
        <div className="container-page">
          <Reveal>
            <GalleryGrid images={[...galleryImages]} filters={categories} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
