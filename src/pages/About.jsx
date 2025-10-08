import { Link } from 'react-router-dom'

const About = () => {
  const values = [
    {
      title: 'Inkludering',
      description: 'Vi jobber for et inkluderende studentmiljø hvor alle føler seg velkommen og støttet.'
    },
    {
      title: 'Samarbeid',
      description: 'Vi tror på kraften i samarbeid og jobber tett med studenter, bedrifter og organisasjoner.'
    },
    {
      title: 'Frivillighet',
      description: 'Alt vi gjør er basert på frivillighet og engasjement fra studenter og samarbeidspartnere.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section 
        className="relative bg-gradient-to-br from-gray-50 to-brand-50 py-24 md:py-28 lg:py-32 min-h-[60vh] md:min-h-[65vh]"
        style={{
          backgroundImage: 'url(/about-hero.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Om NHHAid
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto drop-shadow-md">
              Vi er en organisasjon som støtter barn i fattige land med utdanning. 
              Vårt nåværende prosjekt fokuserer på å gi utdanning til barn i Malawi.
            </p>
          </div>
        </div>
        {/* Background handled via inline style for hero */}
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Hvem er vi?
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  NHHAid ble etablert i 1972 og jobber for å støtte barn i fattige land 
                  med utdanning. Vi er en organisasjon drevet av NHH-studenter som 
                  samler inn midler for å gi utdanning til barn som trenger det mest.
                </p>
                <p>
                  Vårt nåværende prosjekt fokuserer på Malawi, hvor vi jobber for å 
                  gi utdanning til mange barn som ellers ikke ville fått muligheten.
                </p>
                <p>
                  Hvert år arrangerer førsteårsstudenter aktiviteter for å samle inn 
                  midler til våre prosjekter. Vårt arbeid er basert på frivillighet 
                  og engasjement fra NHH-studenter.
                </p>
              </div>
            </div>
            <div className="bg-gray-100 rounded-xl p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Vår historie
              </h3>
              <p className="text-gray-600">
                NHHAid ble etablert i 1972 og har i over 50 år jobbet for å støtte 
                barn i fattige land med utdanning. Vi har hatt prosjekter i flere 
                land og fokuserer nå på Malawi hvor vi gir utdanning til mange barn.
              </p>
            </div>
          </div>

          {/* Values section */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Våre verdier
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA section */}
          <div className="bg-brand-500 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Bli med oss!
            </h2>
            <p className="text-brand-100 mb-6">
              Enten du vil være frivillig, samarbeidspartner eller bare støtte vårt arbeid - 
              vi setter pris på din deltakelse.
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
        </div>
      </section>
    </div>
  )
}

export default About
