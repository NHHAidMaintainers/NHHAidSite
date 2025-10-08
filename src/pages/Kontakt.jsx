const Kontakt = () => {

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-brand-50 py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Kontakt oss
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Har du spørsmål, ønsker å samarbeide eller vil du melde deg som frivillig? 
              Vi hører gjerne fra deg!
            </p>
          </div>
        </div>
        {/* Hero image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="/hero-kontakt.jpg" 
            alt="NHH studenter diskuterer og samarbeider" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Contact info */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Kontaktinformasjon
            </h2>
            <p className="text-lg text-gray-600">
              Ta kontakt med oss for spørsmål, samarbeid eller frivillighetsarbeid
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">E-post</h3>
              <p className="text-gray-600 mb-2">infonhhaid@gmail.com</p>
              <a 
                href="mailto:infonhhaid@gmail.com" 
                className="text-brand-600 hover:text-brand-700 font-medium"
              >
                Send e-post
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Telefon</h3>
              <p className="text-gray-600 mb-2">+47 123 45 678</p>
              <a 
                href="tel:+4712345678" 
                className="text-brand-600 hover:text-brand-700 font-medium"
              >
                Ring oss
              </a>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Adresse</h3>
              <p className="text-gray-600 mb-2">Helleveien 30<br />5045 Bergen</p>
              <a 
                href="https://maps.google.com/?q=Helleveien+30,+5045+Bergen" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-brand-600 hover:text-brand-700 font-medium"
              >
                Se på kart
              </a>
            </div>
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Åpningstider
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Mandag - Fredag</h4>
                <p className="text-gray-600">09:00 - 17:00</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Lørdag</h4>
                <p className="text-gray-600">10:00 - 15:00</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Søndag</h4>
                <p className="text-gray-600">Stengt</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Kontakt
