import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section
      className="relative flex min-h-[68vh] items-center py-20 md:min-h-[78vh] md:py-28"
      style={{
        backgroundImage: 'url(/IMG_6378.JPG)',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-brand-100">
            NHH Aid
          </p>
          <h1 className="mb-6 text-4xl font-bold text-white drop-shadow-lg md:text-6xl">
            Engasjement for utdanning i Malawi
          </h1>
          <p className="mx-auto mb-4 max-w-3xl text-lg leading-8 text-white drop-shadow-md md:text-2xl">
            Norges Handelshøyskoles studentdrevne bistandsorganisasjon
          </p>
          <p className="mx-auto mb-10 max-w-3xl text-base leading-8 text-white/95 md:text-xl">
            NHH Aid samler inn midler til UNICEF og prosjektet "Education for Malawi".
            Gjennom frivillighet, Aksjonuken og samarbeid på tvers av studentmiljøet
            jobber vi for at flere barn i Malawi skal få tilgang til skole og et trygt
            læringsmiljø.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/aksjonuken" className="btn-primary px-8 py-4 text-lg">
              Se Aksjonuken
            </Link>
            <Link to="/om-oss" className="btn-secondary px-8 py-4 text-lg">
              Les mer om oss
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
