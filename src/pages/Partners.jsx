import { Link } from 'react-router-dom'

const partners = [
  {
    name: 'UNICEF',
    description:
      'UNICEF er vår langsiktige samarbeidspartner i arbeidet for utdanning i Malawi, og sikrer at midlene vi samler inn går direkte til prosjektet "Education for Malawi".',
    logo: '/unicef.png',
    website: 'https://www.unicef.no'
  },
  {
    name: 'Næringslivspartner',
    description:
      'I mange år har NHH Aid hatt en stabil og verdifull samarbeidspartner. Nå åpner vi for nye samarbeid med aktører som ønsker en unik plattform for rekruttering og eksponering mot engasjerte, verdidrevne og dyktige studenter.'
  }
]

const Partners = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="relative overflow-hidden bg-gray-900 py-20"
      >
        <div className="absolute inset-0">
          <img
            src="/Partnere bilde.JPG"
            alt="Partnere og samarbeid rundt NHH Aid"
            className="h-full w-full object-cover object-center"
            style={{ objectPosition: 'center 68%' }}
          />
        </div>
        <div className="absolute inset-0 bg-black/35"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              Våre partnere
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-white">
              Vi samarbeider med UNICEF og næringslivet for å styrke studentmiljøet ved
              NHH og skape varige resultater for utdanning i Malawi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <p className="text-lg leading-8 text-gray-600">
              Samarbeidet med våre partnere gjør det mulig å videreføre både den
              humanitære innsatsen og tradisjonene rundt Aksjonsuken. De bidrar på ulike
              måter, men med et felles mål om å styrke utdanningsmulighetene for barn i
              Malawi.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-2">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="card text-center transition-shadow duration-200 hover:shadow-md"
              >
                {partner.logo && (
                  <div className="mx-auto mb-8 flex h-56 w-full max-w-[20rem] items-center justify-center rounded-3xl bg-gray-100 px-6">
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      className="max-h-28 w-full object-contain"
                    />
                  </div>
                )}
                <h3 className="mb-3 text-2xl font-semibold text-gray-900">{partner.name}</h3>
                <p className="mb-6 leading-7 text-gray-600">{partner.description}</p>
                {partner.website && (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-brand-500 transition-colors duration-200 hover:text-brand-600"
                  >
                    Besøk nettside →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">Takk til våre partnere</h2>
          <p className="mx-auto mb-8 max-w-3xl text-xl leading-8 text-gray-600">
            Uten våre samarbeidspartnere hadde vi ikke kunnet gjøre det vi gjør. Vi
            setter stor pris på støtten som gjør det mulig for NHH Aid å samle inn
            midler til målrettede utdanningsprosjekter i Malawi.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/kontakt" className="btn-primary">
              Bli samarbeidspartner
            </Link>
            <Link to="/formal-samarbeid" className="btn-secondary">
              Les mer om samarbeid
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Partners
