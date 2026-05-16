export const services = [
  {
    slug: 'polstermoebel',
    eyebrow: 'Hauptfokus',
    title: 'Polstermöbel restaurieren',
    description:
      'Individuelle, detailgetreue und stilgerechte Renovierung von Polstermöbeln — vom freigelegten Gestell bis zum neuen Bezug. Hauptaugenmerk des Chefs persönlich.',
    image: '/images/polstermoebel/pm-09-fauteuil-vorher.jpeg',
    alt: 'Antiker Fauteuil vor der Restaurierung in der Werkstatt Mayr',
  },
  {
    slug: 'tapezieren-malerei',
    eyebrow: 'Wandarbeiten',
    title: 'Tapezieren & Malerei',
    description:
      'Einfache und handbemalte Wandtapeten, klassische Malerarbeiten, Akzentwände. Spezielles Fachwissen für aufwendige Stoffe und Papiere.',
    image: '/images/tapeten/tap-01-wandtapete-salon.jpeg',
    alt: 'Aufwendige Wandtapete in einem Wiener Salon',
  },
  {
    slug: 'vorhaenge-dekorationen',
    eyebrow: 'Maßanfertigung',
    title: 'Vorhänge & Dekorationen',
    description:
      'Vorhänge nach Maß genäht, Stoffe abgestimmt auf Raum und Möbel. Beratung im Geschäftsportal in der Brunnengasse.',
    image: '/images/vorhaenge/vh-01-vorhang-wohnzimmer.jpeg',
    alt: 'Maßgefertigter Vorhang in einem Wohnzimmer',
  },
  {
    slug: 'boden-sonnenschutz',
    eyebrow: 'Wohnraum',
    title: 'Bodenbeläge & Sonnenschutz',
    description:
      'Parkett, Laminat, PVC, Teppichböden — fachgerecht verlegt. Jalousien, Rollos und Plissees nach Maß.',
    image: '/images/boden/bd-01-parkett-verlegt.jpeg',
    alt: 'Fachgerecht verlegter Parkettboden',
  },
] as const;

export const faqs = [
  {
    q: 'Was kostet eine Polstermöbel-Restaurierung?',
    a: 'Jedes Stück ist individuell — der Preis hängt vom Zustand des Gestells, der gewählten Polsterung (Federkern, Rosshaar, Schaum) und vor allem vom Bezugsstoff ab. Wir erstellen Ihnen gerne nach einer Besichtigung in unserer Werkstatt in der Brunnengasse ein verbindliches Angebot. Bringen Sie das Möbel gern persönlich vorbei oder schicken Sie uns vorab Fotos.',
  },
  {
    q: 'Wie lange dauert eine Restaurierung?',
    a: 'Eine vollständige Restaurierung eines Fauteuils dauert je nach Aufwand zwei bis sechs Wochen. Wir arbeiten in mehreren Etappen — Gestell prüfen, Polsterung neu aufbauen, Bezug anbringen. Wir nehmen uns Zeit, weil es nicht anders geht: nach Maß, nicht nach Masse.',
  },
  {
    q: 'Welche Stoffe können Sie verarbeiten?',
    a: 'Wir arbeiten mit allen klassischen Bezugsstoffen — Leinen, Baumwolle, Wollstoffe, Samt, Damast, Velours, Mikrofaser, Echtleder und Kunstleder. Wir führen Musterbücher namhafter europäischer Stoffhäuser im Geschäft. Sie dürfen Stoffe auch selbst beistellen.',
  },
  {
    q: 'Holen Sie die Möbel ab?',
    a: 'Ja. Auf Wunsch holen wir Ihre Polstermöbel in Wien und Umgebung ab und liefern sie nach der Restaurierung wieder zu Ihnen zurück. Sprechen Sie uns telefonisch an, wir vereinbaren einen Termin.',
  },
  {
    q: 'Arbeiten Sie auch außerhalb von Wien?',
    a: 'Unser Geschäft und unsere Werkstatt sind in 1160 Wien. Restaurierungen führen wir für ganz Wien und das nahe Umland durch. Bei größeren Aufträgen — auch Tapezieren und Bodenarbeiten vor Ort — sprechen Sie uns bitte direkt an.',
  },
] as const;

export const testimonials = [
  {
    text: 'Mein Großvater hat den Sessel 1962 gekauft. Bei Herrn Mayr sieht er aus wie damals — nur besser. Das ist Handwerk, das es kaum noch gibt.',
    name: 'M. Schober',
    location: 'Wien-Hernals',
  },
  {
    text: 'Sehr persönliche Beratung, die Stoffauswahl gemeinsam mit Frau Mayr war eine echte Freude. Die Vorhänge hängen perfekt.',
    name: 'A. Bauer',
    location: 'Wien-Josefstadt',
  },
  {
    text: 'Drei Biedermeier-Stühle restauriert. Die Gestelle wurden behutsam überarbeitet, der Bezugsstoff wunderbar ausgesucht.',
    name: 'Dr. K. Lederer',
    location: 'Wien-Innere Stadt',
  },
] as const;

export const team = [
  {
    name: 'Norbert Mayr',
    role: 'Tapezierermeister · Geschäftsführer',
    bio: 'Dritte Generation seit 1916. Restauration von Polstermöbeln, persönliche Kundenberatung. Einst jüngster Tapezierermeister von Wien.',
    image: '/images/team/norbert-mayr.jpeg',
  },
  {
    name: 'Ingeborg Mayr',
    role: 'Schneiderin · Tapeziererfacharbeiterin',
    bio: 'Verkauf und Kundenberatung. Stoffberatung, Schnitte, Nähen von Vorhängen.',
    image: '/images/team/ingeborg-mayr.jpeg',
  },
  {
    name: 'Harald Honeder',
    role: 'Tapezierermeister · seit 1975 im Team',
    bio: 'Sonnenschutz, Bodenbelagsarbeiten, Kundenberatung. Ein halbes Jahrhundert im Betrieb.',
    image: '/images/team/harald-honeder.jpeg',
  },
  {
    name: 'René Vacek',
    role: 'Tapezierer Facharbeiter · seit 1988 im Team',
    bio: 'Malerei und Tapetenarbeiten. Auch sehr aufwendige, handbemalte Tapeten gehören zu seinem Spezialgebiet.',
    image: '/images/team/rene-vacek.jpeg',
  },
] as const;

export const galleryImages = [
  // Polstermöbel — main series
  { src: '/images/polstermoebel/pm-09-fauteuil-vorher.jpeg', alt: 'Fauteuil vor der Restaurierung — Ausgangszustand', category: 'Polstermöbel', tag: 'Vorher' },
  { src: '/images/polstermoebel/pm-09a-gestell-freigelegt.jpeg', alt: 'Freigelegtes Holzgestell eines Fauteuils', category: 'Polstermöbel', tag: 'Schritt 1 — Gestell' },
  { src: '/images/polstermoebel/pm-09b-federung.jpeg', alt: 'Neu aufgebaute Federung mit Sprungfedern', category: 'Polstermöbel', tag: 'Schritt 2 — Federung' },
  { src: '/images/polstermoebel/pm-09c-rosshaar.jpeg', alt: 'Rosshaarpolsterung als klassische Naturfüllung', category: 'Polstermöbel', tag: 'Schritt 3 — Rosshaar' },
  { src: '/images/polstermoebel/pm-09d-grundpolsterung.jpeg', alt: 'Grundpolsterung formgebend aufgearbeitet', category: 'Polstermöbel', tag: 'Schritt 4 — Grundpolster' },
  { src: '/images/polstermoebel/pm-09e-zwischenbespannung.jpeg', alt: 'Zwischenbespannung vor dem Aufbringen des Bezugs', category: 'Polstermöbel', tag: 'Schritt 5 — Zwischenbespannung' },
  { src: '/images/polstermoebel/pm-09f-bezug-anbringen-01.jpeg', alt: 'Bezugsstoff wird zugeschnitten und angepasst', category: 'Polstermöbel', tag: 'Schritt 6 — Bezug' },
  { src: '/images/polstermoebel/pm-09f-bezug-anbringen-04.jpeg', alt: 'Bezug wird präzise an den Kanten geheftet', category: 'Polstermöbel', tag: 'Schritt 6 — Bezug' },
  { src: '/images/polstermoebel/pm-09g-detail-naht.jpeg', alt: 'Naht- und Kantendetail an der fertigen Lehne', category: 'Polstermöbel', tag: 'Detail' },
  { src: '/images/polstermoebel/pm-09h-detail-knopf.jpeg', alt: 'Handgesetzter Polsterknopf im Detail', category: 'Polstermöbel', tag: 'Detail' },
  { src: '/images/polstermoebel/pm-09i-fauteuil-nachher.jpeg', alt: 'Fauteuil nach der Restaurierung — fertiges Ergebnis', category: 'Polstermöbel', tag: 'Nachher' },
  // andere Polstermöbel
  { src: '/images/polstermoebel/pm-01-fauteuil-restauriert.jpeg', alt: 'Restaurierter Fauteuil mit neuem Bezugsstoff', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-02-sessel-gruener-stoff.jpeg', alt: 'Restaurierter Sessel mit grünem Bezugsstoff', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-03-armlehnstuhl.jpeg', alt: 'Armlehnstuhl mit gemustertem Bezug nach Restaurierung', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-04-sitzgarnitur.jpeg', alt: 'Komplette Sitzgarnitur in der Werkstatt fertig restauriert', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-05-sofa-restauriert.jpeg', alt: 'Restauriertes Sofa mit klassischem Bezugsstoff', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-06-stuhl-detail.jpeg', alt: 'Detail einer restaurierten Sitzfläche', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-07-lehnstuhl.jpeg', alt: 'Restaurierter Lehnstuhl in voller Ansicht', category: 'Polstermöbel' },
  { src: '/images/polstermoebel/pm-08-sessel-paar.jpeg', alt: 'Paar restaurierter Sessel mit aufeinander abgestimmten Stoffen', category: 'Polstermöbel' },
  // Tapeten
  { src: '/images/tapeten/tap-01-wandtapete-salon.jpeg', alt: 'Aufwendige Wandtapete in einem Wiener Salon', category: 'Tapezieren' },
  { src: '/images/tapeten/tap-02-wandtapete-detail.jpeg', alt: 'Detail einer fein verarbeiteten Wandtapete', category: 'Tapezieren' },
  { src: '/images/tapeten/tap-04-handbemalt-detail.jpeg', alt: 'Detail einer handbemalten Tapete', category: 'Tapezieren' },
  { src: '/images/tapeten/tap-05-handbemalt-wand.jpeg', alt: 'Handbemalte Tapete an einer Wand verarbeitet', category: 'Tapezieren' },
  // Vorhänge
  { src: '/images/vorhaenge/vh-01-vorhang-wohnzimmer.jpeg', alt: 'Vorhang nach Maß in einem Wohnzimmer', category: 'Vorhänge' },
  { src: '/images/vorhaenge/vh-02-vorhang-schlafzimmer.jpeg', alt: 'Vorhang in einem Schlafzimmer', category: 'Vorhänge' },
  { src: '/images/vorhaenge/vh-03-vorhang-detail.jpeg', alt: 'Detail einer Vorhangaufhängung', category: 'Vorhänge' },
  // Sonnenschutz
  { src: '/images/sonnenschutz/ss-01-jalousie-fenster.jpeg', alt: 'Jalousie am Fenster montiert', category: 'Sonnenschutz' },
  { src: '/images/sonnenschutz/ss-03-rollo-wohnraum.jpeg', alt: 'Rollo in einem Wohnraum', category: 'Sonnenschutz' },
  { src: '/images/sonnenschutz/ss-05-aussenraffstore.jpeg', alt: 'Außenraffstore an einem Fenster', category: 'Sonnenschutz' },
  // Boden
  { src: '/images/boden/bd-01-parkett-verlegt.jpeg', alt: 'Frisch verlegter Parkettboden', category: 'Bodenbeläge' },
  { src: '/images/boden/bd-03-parkett-raum.jpeg', alt: 'Parkettboden in einem Wohnraum', category: 'Bodenbeläge' },
  { src: '/images/boden/bd-04-teppichboden.jpeg', alt: 'Hochwertiger Teppichboden verlegt', category: 'Bodenbeläge' },
] as const;
