import { Link } from 'react-router-dom'

const Partners = () => {
  const partners = [
    {
      name: 'UNICEF',
      description: 'Samarbeid om globale utviklingsprosjekter og studentengasjement',
      logo: '/unicef.png',
      website: 'https://www.unicef.no'
    },
    {
      name: 'PwC',
      description: 'Samarbeid om karriereveiledning og praktiske muligheter for studenter',
      logo: '/pwc.png',
      website: 'https://www.pwc.no'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-brand-50 py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Våre partnere
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Vi samarbeider med UNICEF og PwC for å styrke studentmiljøet ved NHH 
              og skape verdifulle muligheter for våre studenter.
            </p>
          </div>
        </div>
        {/* Hero image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="/hero-partners.jpg" 
            alt="Samarbeid mellom NHH studenter og bedrifter" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Partners grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {partners.map((partner, index) => (
              <div key={index} className="card hover:shadow-md transition-shadow duration-200">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-gray-100 rounded-lg flex items-center justify-center">
                    <img 
                      src={partner.logo} 
                      alt={`${partner.name} logo`}
                      className="w-28 h-28 object-contain"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {partner.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {partner.description}
                  </p>
                  <a 
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-500 hover:text-brand-600 font-medium text-sm transition-colors duration-200"
                  >
                    Besøk nettside →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thank you section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Takk til våre partnere
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Uten våre samarbeidspartnere hadde vi ikke kunnet gjort det vi gjør. 
            Vi setter stor pris på deres støtte og samarbeid.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/kontakt" 
              className="btn-primary"
            >
              Bli samarbeidspartner
            </Link>
            <Link 
              to="/formal-samarbeid" 
              className="btn-secondary"
            >
              Les mer om samarbeid
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Partners
