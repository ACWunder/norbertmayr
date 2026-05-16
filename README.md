# Norbert Mayr — Tapezierermeister

Modernes Next.js-14-Mockup für den Wiener Tapezierermeisterbetrieb Norbert Mayr (Brunnengasse 35, 1160 Wien — seit 1916).

## Stack

- Next.js 14 (App Router) · React 18 · TypeScript
- Tailwind CSS 3
- Framer Motion (Scroll-Reveal, Hero-Parallax, Lightbox)
- next/image für alle Assets · next/font für Cormorant Garamond + Inter

## Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production-Build
npm run start    # Production-Server
```

## Struktur

```
app/
  layout.tsx            Globales Layout, Fonts, JSON-LD LocalBusiness, OpenGraph
  page.tsx              Startseite
  leistungen/           4 Anker-Sektionen
  galerie/              Grid + Filter + Lightbox
  ueber-uns/            Timeline 1916→heute · Team · Auszeichnungen
  kontakt/              Kontaktdaten · Formular · OpenStreetMap-Karte
  impressum, datenschutz  Platzhalter
components/             Header, Footer, Logo, Hero, Reveal, ServiceTile, …
lib/                    site.ts (Adressdaten), content.ts (Texte/Galerie)
public/images/          Bildbestand, semantisch sortiert
```

## Farbpalette

| Token | Hex | Verwendung |
|---|---|---|
| `sage` | `#4B5D4E` | Primärer Akzent (Eyebrows, Linien, eine ganze Sektion) |
| `terracotta` | `#B0573D` | Warmer Sekundärakzent (Damast/Samt-Anmutung) |
| `brass` | `#A88A5C` | Goldenes Detail (Hero, Footer-Gradient) |
| `wool` / `clay` | `#F4F0E8` / `#EBDDC9` | Helle Backgrounds |
| `ink` | `#2A2723` | Text + Polster-Sektion |

## Status

Mockup — nicht für den Live-Einsatz konfiguriert. Vor Deployment zu erledigen:

- echtes Kontaktformular-Backend (derzeit Client-Side-Mock)
- vollständige Impressums- und Datenschutztexte
- offizielles Logo „Plattform Wiener Kunsthandwerk"
- echte Google-Bewertungen statt Testimonial-Platzhalter
