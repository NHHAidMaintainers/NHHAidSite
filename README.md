# NHHAid - Statisk nettside

En enkel informasjonsnettside for NHHAid bygget med Vite, React og Tailwind CSS.

## Krav

- Node.js 16 eller nyere
- npm eller yarn

## Installasjon

1. Klon repositoriet eller last ned filene
2. Installer avhengigheter:

```bash
npm install
```

## Utvikling

Start utviklingsserveren:

```bash
npm run dev
```

Nettsiden vil være tilgjengelig på `http://localhost:5173`

## Bygg

For å bygge produksjonsversjonen:

```bash
npm run build
```

Dette genererer en `dist/` mappe med alle filene som trengs for produksjon.

## Forhåndsvisning

For å forhåndsvise produksjonsbygg:

```bash
npm run preview
```

## Deploy

### Vercel

1. Last opp prosjektet til GitHub
2. Koble til Vercel og velg repositoriet
3. Vercel vil automatisk bygge og deploye

### Netlify

1. Last opp prosjektet til GitHub
2. Koble til Netlify og velg repositoriet
3. Byggekommando: `npm run build`
4. Publish directory: `dist`

### GitHub Pages

1. Bygg prosjektet: `npm run build`
2. Last opp innholdet i `dist/` mappen til GitHub Pages

## Struktur

```
src/
├── components/          # Gjenbrukbare komponenter
│   ├── Navbar.jsx      # Navigasjonsmeny
│   ├── Footer.jsx      # Bunntekst
│   └── Hero.jsx        # Hero-seksjon
├── pages/              # Sider/ruter
│   ├── Home.jsx        # Hjem
│   ├── About.jsx       # Om oss
│   ├── Partners.jsx    # Partnere
│   ├── FormalSamarbeid.jsx # Formål & samarbeid
│   ├── Aksjonsuken.jsx # Aksjonsuken
│   └── Kontakt.jsx     # Kontakt
├── App.jsx             # Hovedkomponent
├── main.jsx           # App-oppstart
└── index.css          # Stilark

public/
├── logo.svg           # Hovedlogo
├── og-image.jpg       # Open Graph bilde
└── partner-logos/     # Partnerlogoer
```

## Tilpassing

### Logo og farger

- Endre `public/logo.svg` for hovedlogo
- Endre `tailwind.config.js` for fargepalett
- Endre `src/index.css` for tilpassede stiler

### Innhold

- **Tekster**: Rediger filene i `src/pages/` for å endre innhold
- **Partnere**: Oppdater `src/pages/Partners.jsx` med ekte partnerlogoer
- **Aksjonsuken**: Oppdater `src/pages/Aksjonsuken.jsx` med ekte program
- **Kontakt**: Endre kontaktinformasjon i `src/pages/Kontakt.jsx`

### SEO

- Endre `index.html` for meta-tagger
- Oppdater Open Graph bilde i `public/og-image.jpg`

## TODO

- [ ] Bytt logo og fargepalett når profil er klar
- [ ] Legg inn ekte partnerlogoer og lenker
- [ ] Oppdater program og dato for Aksjonsuken
- [ ] Vurder Netlify/Vercel form i stedet for mailto
- [ ] Skriv personvern og ev. informasjonskapsler (lenke i footer)

## Teknologi

- **Vite** - Byggeverktøy
- **React** - Frontend-rammeverk
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **PostCSS** - CSS-prosessering

## Tilgjengelighet

Nettsiden følger WCAG nivå AA retningslinjer:

- Tastaturnavigasjon
- Kontrast ≥ 4.5:1
- Semantisk HTML
- Alt-tekster på bilder
- Fokusmarkering

## Ytelse

- Optimalisert for Vite prod build
- Minimal JavaScript-bundle
- Optimaliserte bilder
- Ingen tunge tredjepartsbibliotek
