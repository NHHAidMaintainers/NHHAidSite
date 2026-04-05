import { Link } from 'react-router-dom'

const eventImages = [
  {
    src: '/IMG_6376.JPG',
    alt: 'Deltakere under arrangement i Aksjonuken'
  },
  {
    src: '/IMG_6400.JPG',
    alt: 'Studenter samlet til innsamlingsaktivitet'
  },
  {
    src: '/IMG_6388.jpg',
    alt: 'Stemningsbilde fra arrangement i regi av NHH Aid'
  }
]

const internaftenImages = [
  {
    src: '/IMG_6396.JPG',
    alt: 'Scenebilde fra Internaften'
  },
  {
    src: '/IMG_6401.JPG',
    alt: 'Publikum og frivillige under Internaften'
  }
]

const program = [
  {
    day: 'Mandag',
    date: '15. september',
    activities: ['KICK OFF I BED1 - kl. 14.00', 'CASINONIGHT - kl. 18.00']
  },
  {
    day: 'Tirsdag',
    date: '16. september',
    activities: ['BEER MILE - kl. 12.00']
  },
  {
    day: 'Onsdag',
    date: '17. september',
    activities: ['PwC BALLONGSLIPP - kl. 12.00', 'PUB QUIZ - kl. 18.00']
  },
  {
    day: 'Torsdag',
    date: '18. september',
    activities: ['LØP FOR MALAWI + STRAVA - kl. 12.00']
  },
  {
    day: 'Fredag',
    date: '19. september',
    activities: ['BILLETTSLIPP - kl. 10.00', 'KANONBALL-TURNERING - kl. 12.00']
  },
  {
    day: 'Lørdag',
    date: '20. september',
    activities: ['INTERNAFTEN']
  }
]

const Aksjonuken = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="relative flex min-h-[60vh] items-center justify-center py-24 md:min-h-[65vh] md:py-28 lg:py-32"
        style={{
          backgroundImage: 'url(/IMG_6376.JPG)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
              Aksjonuken 2025
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-white drop-shadow-md">
              Vår årlige aksjonsuke for å samle inn midler til utdanning for barn i
              Malawi. Aksjonuken 2025 går fra 15. til 20. september og samler hele NHH
              rundt et felles mål.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Aksjonuken</h2>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600">
              Hvert år arrangerer førstekullistene ved Norges Handelshøyskole en
              innsamlingsaksjon i regi av NHH Aid til støtte for UNICEF Norges
              humanitære arbeid. Aksjonuken er et samarbeid med PwC og har de siste
              årene samlet inn rundt en million kroner i året, som går uavkortet til
              UNICEF-prosjektet «Education for Malawi».
            </p>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              Pengene samles inn gjennom en hel uke med forskjellige arrangementer og
              aktiviteter, både internt på skolen og rundt omkring i Bergen by. Hvert
              førsteårskull på skolen har som mål å samle inn mest mulig til det viktige
              arbeidet i Malawi og samtidig slå alle rekordene fra tidligere aksjonsuker.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 to-white shadow">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-100 opacity-40"></div>
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-brand-100 opacity-40"></div>
            <div className="relative flex items-start gap-4 p-6 md:p-8">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-md">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15 3H9v4H5v6c0 3.866 3.582 7 8 7s8-3.134 8-7V7h-4V3h-2zm2 4h2v6c0 3.309-3.14 6-7 6s-7-2.691-7-6V7h2v2h10V7zM9 5h6v2H9V5z" />
                </svg>
              </div>
              <div>
                <h3 className="mb-1 text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl">
                  Rekord 2024: 1,6 millioner NOK innsamlet
                </h3>
                <p className="text-lg text-gray-700">
                  NHH Aid-studenter satte ny rekord i 2024 og samlet inn 1,6 millioner
                  kroner til utdanning for barn i Malawi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Bilder fra arrangementene</h2>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600">
              Gjennom uka fylles skolen og Bergen by med aktiviteter, konkurranser og
              arrangementer som engasjerer både studenter og støttespillere.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {eventImages.map((image) => (
              <div key={image.src} className="overflow-hidden rounded-3xl bg-white shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-80 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">Ukesprogram</h2>
          <div className="space-y-8">
            {program.map((day) => (
              <div key={day.day} className="card">
                <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">{day.day}</h3>
                  <span className="font-medium text-brand-600">{day.date}</span>
                </div>
                <div className="space-y-2">
                  {day.activities.map((activity) => (
                    <div key={activity} className="flex items-start">
                      <div className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-brand-600"></div>
                      <p className="text-gray-700">{activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Internaften</h2>
            <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-600">
              Internaften er aksjonsukens mest tradisjonsrike arrangement, og markerer
              slutten på ukens festligheter på høytidelig vis. Dette er et forrykende
              show etterfulgt av en storslått auksjon for studentene ved NHH.
            </p>
            <p className="mx-auto mt-4 max-w-4xl text-lg leading-8 text-gray-600">
              Studentene selv og skolens mangfoldige interessegrupper står for
              majoriteten av underholdningen. Kvelden er fylt med kreative og varierte
              innslag for å gi en passende avslutning på en intensiv og innholdsrik
              aksjonsuke.
            </p>
            <p className="mx-auto mt-4 max-w-4xl text-lg leading-8 text-gray-600">
              Et av høydepunktene er auksjonen, der de høyeste donasjonene kan stikke av
              med en rekke spennende pakker. Vi gleder oss til å se deg der.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {internaftenImages.map((image) => (
              <div key={image.src} className="overflow-hidden rounded-3xl bg-white shadow-lg">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-96 w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-500 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-white">Meld deg som frivillig</h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-brand-100">
            Bli med oss i å arrangere Aksjonuken 2025 og bidra til utdanning for barn i
            Malawi.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/kontakt"
              className="rounded-lg bg-white px-8 py-3 font-medium text-brand-500 transition-colors duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Meld deg som frivillig
            </Link>
            <Link
              to="/om-oss"
              className="rounded-lg border-2 border-white px-8 py-3 font-medium text-white transition-colors duration-200 hover:bg-white hover:text-brand-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Les mer om oss
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Aksjonuken
