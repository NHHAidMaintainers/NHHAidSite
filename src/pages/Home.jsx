import Hero from '../components/Hero'
import { Link } from 'react-router-dom'

const Home = () => {
  const infoCards = [
    {
      title: 'Vårt formål',
      description: 'Vi støtter barn i fattige land med utdanning. Vårt nåværende prosjekt fokuserer på Malawi.',
      link: '/formal-samarbeid',
      linkText: 'Les mer om formål'
    },
    {
      title: 'Aksjonuken 2025',
      description: 'Vår årlige aksjonsuke for å samle inn midler til utdanning for barn i Malawi. Startet 14. september.',
      link: '/aksjonuken',
      linkText: 'Se program'
    },
    {
      title: 'Partnere',
      description: 'Vi samarbeider med UNICEF og PwC for å støtte våre prosjekter.',
      link: '/partnere',
      linkText: 'Se partnere'
    }
  ]

  return (
    <div>
      <Hero />
      
      {/* Info cards section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hva gjør vi?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              NHHAid er en organisasjon etablert i 1972 som støtter barn i fattige land med utdanning. 
              Vårt nåværende prosjekt fokuserer på å gi utdanning til barn i Malawi.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {infoCards.map((card, index) => (
              <div key={index} className="card hover:shadow-md transition-shadow duration-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {card.description}
                </p>
                <Link 
                  to={card.link}
                  className="text-brand-600 hover:text-brand-700 font-medium transition-colors duration-200"
                >
                  {card.linkText} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Bli med oss!
          </h2>
          <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            Enten du vil være frivillig, samarbeidspartner eller bare støtte vårt arbeid 
            for å gi utdanning til barn i Malawi - vi setter pris på din deltakelse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/kontakt" 
              className="bg-white text-brand-500 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Ta kontakt
            </Link>
            <Link 
              to="/aksjonuken" 
              className="border-2 border-white text-white hover:bg-white hover:text-brand-500 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Se Aksjonuken
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
