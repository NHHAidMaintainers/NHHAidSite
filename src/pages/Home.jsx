import { Link } from 'react-router-dom'
import Hero from '../components/Hero'

const Home = () => {
  return (
    <div>
      <Hero />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Norges Handelshøyskoles studentdrevne bistandsorganisasjon
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-600 md:text-xl">
              NHH Aid er en humanitær studentorganisasjon ved NHH som kombinerer
              frivillighet, tradisjon og langsiktig innsats for barn og unge i Malawi.
              Gjennom hele året arbeider vi for å samle inn midler, skape engasjement
              og bygge et fellesskap rundt et formål som strekker seg langt utover campus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-6 text-lg leading-8 text-gray-600">
              <p>
                Pengene NHH Aid samler inn går uavkortet til UNICEF og
                utdanningsprosjektet "Education for Malawi". Prosjektet bidrar til
                bygging av skoler, utdanning av lærere og bedre rammer for læring i et
                av verdens fattigste land. Arbeidet handler ikke bare om skolebygg, men
                om å bryte ned barrierer som hindrer barn i å gå på skolen og skape et
                læringsmiljø der flere kan fullføre utdanningen sin.
              </p>
              <p>
                Siden alle pengene vi samler inn går direkte til UNICEF, dekkes
                driftskostnadene av Studentforeningen ved Norges Handelshøyskole. Det
                gjør at bidrag fra studenter, partnere og støttespillere får størst
                mulig effekt i prosjektet vi støtter.
              </p>
              <p>
                Aksjonsuken er det mest synlige høydepunktet i løpet av året, men arbeidet
                til NHH Aid er helårlig. Gjennom arrangementer, samarbeid og et bredt
                studentengasjement viderefører vi en tradisjon som har preget NHH i flere
                tiår.
              </p>
            </div>

            <div className="rounded-3xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-200">
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">Les mer</h3>
              <div className="space-y-5 leading-7 text-gray-600">
                <p>
                  Vil du vite mer om organisasjonen, prosjektet i Malawi eller hvordan
                  Aksjonsuken fungerer i praksis?
                </p>
                <div className="space-y-3">
                  <Link
                    to="/om-oss"
                    className="block rounded-xl border border-gray-200 bg-white px-5 py-4 font-medium text-gray-900 transition-colors duration-200 hover:border-brand-300 hover:text-brand-600"
                  >
                    Om NHH Aid
                  </Link>
                  <Link
                    to="/formal-samarbeid"
                    className="block rounded-xl border border-gray-200 bg-white px-5 py-4 font-medium text-gray-900 transition-colors duration-200 hover:border-brand-300 hover:text-brand-600"
                  >
                    Formål og samarbeid
                  </Link>
                  <Link
                    to="/aksjonsuken"
                    className="block rounded-xl border border-gray-200 bg-white px-5 py-4 font-medium text-gray-900 transition-colors duration-200 hover:border-brand-300 hover:text-brand-600"
                  >
                    Aksjonsuken og Internaften
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-500 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <img
              src="/IMG_6400.JPG"
              alt="Studenter samlet under arrangement i regi av NHH Aid"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>
          <div className="text-white lg:pl-6">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">
              Frivillighet, fellesskap og utdanning
            </h2>
            <p className="mb-6 text-lg leading-8 text-brand-50">
              NHH Aid er bygget på et enkelt prinsipp: at studentengasjement kan skape
              reelle resultater. Når studenter, partnere og hele NHH-miljøet stiller
              opp, går innsatsen direkte til å styrke utdanningstilbudet i Malawi.
            </p>
            <p className="mb-8 text-lg leading-8 text-brand-50">
              Samtidig er organisasjonen en viktig del av studentmiljøet ved NHH.
              Gjennom verv, arrangementer og innsamlingsarbeid får studentene bidra til
              noe meningsfullt, sammen.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/kontakt"
                className="rounded-lg bg-white px-8 py-3 font-medium text-brand-500 transition-colors duration-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Ta kontakt
              </Link>
              <Link
                to="/team"
                className="rounded-lg border-2 border-white px-8 py-3 font-medium text-white transition-colors duration-200 hover:bg-white hover:text-brand-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
              >
                Møt studentene
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
