import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section 
      className="relative py-20"
      style={{
        backgroundImage: 'url(/hero-home.jpg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Velkommen til <span className="text-brand-300">NHHAid</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto drop-shadow-md">
            Vi styrker studentmiljøet ved NHH gjennom støtte, samarbeid og 
            frivillighetsarbeid. Bli med oss i å skape et bedre studentliv!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/aksjonuken" 
              className="btn-primary text-lg px-8 py-4"
            >
              Se Aksjonuken
            </Link>
            <Link 
              to="/om-oss" 
              className="btn-secondary text-lg px-8 py-4"
            >
              Les mer om oss
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
