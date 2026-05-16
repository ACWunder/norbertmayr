export const site = {
  name: 'Norbert Mayr — Tapezierermeister',
  shortName: 'Tapezierer Mayr',
  founded: 1916,
  generation: 3,
  phone: '+43 1 4920834',
  phoneDisplay: '+43 1 492 08 34',
  phoneHref: 'tel:+4314920834',
  email: 'office@tapezierer-mayr.com',
  emailHref: 'mailto:office@tapezierer-mayr.com',
  address: {
    street: 'Brunnengasse 35',
    postalCode: '1160',
    city: 'Wien',
    country: 'Österreich',
    full: 'Brunnengasse 35, 1160 Wien',
  },
  transport: 'U6 Thaliastraße · Straßenbahn 46 Brunnengasse',
  hours: [
    { days: 'Montag – Donnerstag', time: '9:00 – 16:00 Uhr' },
    { days: 'Freitag', time: '9:00 – 14:00 Uhr' },
  ],
  hoursShort: 'Mo–Do 9–16, Fr 9–14',
  url: 'https://www.tapezierer-mayr.com',
  slogan: 'Wir arbeiten nach Maß – nicht nach Masse.',
  motto: 'Restaurieren statt wegwerfen.',
  geo: { lat: 48.2123, lng: 16.3375 },
} as const;

export const nav = [
  { href: '/', label: 'Start' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/galerie', label: 'Galerie' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/kontakt', label: 'Kontakt' },
];
