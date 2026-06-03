import { Link } from 'react-router-dom'

const projectPeriods = [
  '2003 - 2007: Utdanning i Eritrea',
  '2007 - 2017: Utdanning i Malawi gjennom prosjektet "Schools for Africa"',
  '2017 - 2022: Utdanning i Malawi gjennom prosjektet "Education for Malawi"',
  '2023 - 2028: Utdanning i Malawi gjennom prosjektet "Education for Malawi"'
]

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="relative min-h-[60vh] bg-gradient-to-br from-gray-50 to-brand-50 py-24 md:min-h-[65vh] md:py-28 lg:py-32"
        style={{
          backgroundImage: 'url(/IMG_6369.JPG)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
              Om NHH Aid
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-white drop-shadow-md">
              NHH Aid er Norges Handelshøyskoles humanitære organisasjon, drevet av
              studenter som ønsker å kombinere engasjement på campus med støtte til
              utdanning i Malawi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">Om organisasjonen</h2>
              <div className="space-y-6 leading-8 text-gray-600">
                <p>
                  NHH Aid er Norges Handelshøyskoles humanitære organisasjon som drives
                  av engasjerte studenter. Organisasjonen har vært samarbeidspartner med
                  UNICEF Norge siden 2003, da gruppen fikk eget styre og status som et
                  underutvalg ved Norges Handelshøyskole.
                </p>
                <p>
                  Siden 2007 har NHH Aid arbeidet på helårsbasis med å samle inn penger
                  til UNICEFs utdanningsprosjekter i Malawi. Arbeidet vårt er forankret i
                  et ønske om å gjøre en konkret forskjell for barn som trenger tryggere
                  og bedre tilgang til skolegang.
                </p>
                <p>
                  Organisasjonen er bygget på frivillighet og studentengasjement.
                  Gjennom arrangementer, innsamlingsarbeid og samarbeid på tvers av
                  studentmiljøet ønsker vi både å bidra internasjonalt og å videreføre en
                  viktig tradisjon ved NHH.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl bg-gray-100 shadow-sm">
              <img
                src="/IMG_6388.jpg"
                alt="Frivillige i NHH Aid samlet under arrangement"
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>
          </div>

          <div className="mb-20 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-3xl bg-gray-50 p-8 ring-1 ring-gray-200 md:p-10">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">Historie</h3>
              <p className="leading-8 text-gray-600">
                NHH Aid ble offisielt opprettet som et underutvalg i studentforeningen i
                2003, men har sin historie helt tilbake til 70-tallet. Allerede tidlig
                på 70-tallet begynte studenter ved NHH å arrangere auksjon med aulashow
                til inntekt for utdanning for barn i fattige land.
              </p>
              <p className="mt-4 leading-8 text-gray-600">
                Dette ble senere utvidet med en innsamlingsaksjon, som etter hvert også
                ble en årlig tradisjon. Dagens NHH Aid står derfor i en lang rekke av
                studenter som har brukt tid, kreativitet og fellesskap til å samle inn
                penger til utdanning.
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200 p-8 md:p-10">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">Prosjekter</h3>
              <p className="mb-6 leading-8 text-gray-600">
                NHH Aid har vært samarbeidspartner med UNICEF Norge siden organisasjonen
                offisielt ble opprettet i 2003. Siden den tid har gruppen bidratt med å
                samle inn penger til flere ulike utdanningsprosjekter.
              </p>
              <div className="space-y-4">
                {projectPeriods.map((period) => (
                  <div
                    key={period}
                    className="rounded-2xl bg-gray-50 px-5 py-4 leading-7 text-gray-700"
                  >
                    {period}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-brand-500 p-8 text-center">
            <h2 className="mb-4 text-2xl font-bold text-white">Bli med oss</h2>
            <p className="mb-6 text-brand-100">
              Enten du vil være frivillig, samarbeidspartner eller støtte arbeidet vårt,
              er du velkommen til å bidra til et viktig prosjekt for utdanning i Malawi.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/kontakt"
                className="rounded-lg bg-white px-8 py-3 font-medium text-brand-500 transition-colors duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Ta kontakt
              </Link>
              <Link
                to="/aksjonsuken"
                className="rounded-lg border-2 border-white px-8 py-3 font-medium text-white transition-colors duration-200 hover:bg-white hover:text-brand-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Se Aksjonsuken
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
