import { Link } from 'react-router-dom'

const Team = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-brand-50 py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Vårt team
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Møt de dedikerte menneskene som gjør NHHAid til det det er i dag.
            </p>
          </div>
        </div>
        {/* Hero image */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/about-hero.jpg"
            alt="NHHAid team samlet"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Leadership section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Lederskap 2025</h2>
            <p className="text-lg text-gray-600">Vårt lederteam</p>
          </div>

          <figure className="mb-4">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-gray-50">
              <img
                src="/teamLeaders.jpg"
                alt="Lederskap i NHHAid"
                className="w-full h-auto object-contain"
                style={{ maxHeight: '800px' }}
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="text-center text-sm text-gray-600 mt-3 px-4">
              Fredrik Elsebutangen, Theodor Rivrud Godvik, Fredrik Espedal Jensen, Ane Øvrelid Solås, Julia Hegg, Kristian Elias Anke Koppang, Marthine Strømnes, Peder Klevjer Aasebø Thats from top left to right
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Team photo section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Resten av teamet 2025</h2>
            <p className="text-lg text-gray-600">Våre dedikerte teammedlemmer</p>
          </div>

          <figure className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <img
              src="/teamPhoto.jpg"
              alt="NHHAid team"
              className="w-full h-auto object-contain bg-gray-50"
              style={{ maxHeight: '800px' }}
              loading="eager"
              decoding="async"
            />
            <figcaption className="p-4 text-center text-sm text-gray-600">
              NHHAid – resten av teamet
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  )
}

export default Team
