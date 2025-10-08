import { Link } from 'react-router-dom'

const FormalSamarbeid = () => {
  const supportAreas = [
    {
      title: 'Utdanning i Malawi',
      description: 'Vi gir utdanning til barn i Malawi som ellers ikke ville fått muligheten til å gå på skole.'
    },
    {
      title: 'Førsteårsstudenter',
      description: 'Hvert år arrangerer førsteårsstudenter aktiviteter for å samle inn midler til våre prosjekter.'
    },
    {
      title: 'Innsamling',
      description: 'Vi samler inn midler gjennom forskjellige aktiviteter og arrangementer arrangert av NHH-studenter.'
    },
    {
      title: 'Global påvirkning',
      description: 'Vi jobber for å gi barn i fattige land muligheten til utdanning og en bedre fremtid.'
    }
  ]

  const collaborationPoints = [
    'Vi samarbeider med UNICEF og PwC for å støtte våre prosjekter',
    'Vi jobber tett med NHH-studenter som arrangerer innsamlingsaktiviteter',
    'Vi samarbeider med lokale organisasjoner i Malawi for å gi utdanning',
    'Vi jobber med førsteårsstudenter som hovedaktører i innsamlingsarbeidet',
    'Vi samarbeider med alumni og tidligere studenter som støtter vårt arbeid',
    'Vi jobber med internasjonale partnere for å maksimere vår påvirkning'
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section 
        className="relative bg-gradient-to-br from-gray-50 to-brand-50 py-24 md:py-28 lg:py-32 min-h-[60vh] md:min-h-[65vh]"
        style={{
          backgroundImage: 'url(/purpose.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Formål
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto drop-shadow-md">
              Vi støtter barn i fattige land med utdanning. Vårt nåværende prosjekt 
              fokuserer på å gi utdanning til barn i Malawi.
            </p>
          </div>
        </div>
        {/* Background handled via inline style for hero */}
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* What we support */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Hva gjør vi?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {supportAreas.map((area, index) => (
                <div key={index} className="card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {area.title}
                  </h3>
                  <p className="text-gray-600">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How we collaborate */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Hvordan jobber vi?
            </h2>
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {collaborationPoints.map((point, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center mr-3 mt-1">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-700">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA section */}
          <div className="bg-brand-500 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Bli samarbeidspartner
            </h2>
            <p className="text-brand-100 mb-6">
              Er du interessert i å samarbeide med oss? Vi setter pris på alle 
              som vil bidra til å styrke studentmiljøet ved NHH.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/kontakt" 
                className="bg-white text-brand-500 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Kontakt partnerskap
              </Link>
              <Link 
                to="/partnere" 
                className="border-2 border-white text-white hover:bg-white hover:text-brand-500 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Se våre partnere
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FormalSamarbeid
