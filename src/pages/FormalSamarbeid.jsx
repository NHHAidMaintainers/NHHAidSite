import { Link } from 'react-router-dom'

const FormalSamarbeid = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="relative min-h-[60vh] bg-gradient-to-br from-gray-50 to-brand-50 py-24 md:min-h-[65vh] md:py-28 lg:py-32"
        style={{
          backgroundImage: 'url(/IMG_6396.JPG)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
              Formål
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-white drop-shadow-md">
              Pengene vi samler inn går uavkortet til UNICEF og utdanningsprosjektet
              "Education for Malawi", med mål om å styrke barns tilgang til skole og et
              godt læringsmiljø i Malawi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 text-gray-700 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">Hva pengene går til</h2>
              <p className="mb-4 leading-8">
                Pengene NHH Aid samler inn går uavkortet til UNICEF og
                utdanningsprosjektet "Education for Malawi". Prosjektet bidrar blant
                annet til bygging av skoler og utdanning av lærere i et av verdens
                fattigste land.
              </p>
              <p className="leading-8">
                "Education for Malawi" arbeider for å bryte ned barrierer som forhindrer
                barn fra å gå på skolen og sikre nødvendige rammer for et godt
                læringsmiljø. Det handler både om infrastruktur, kompetanse og trygghet,
                slik at flere barn får mulighet til å lære og fullføre skolegangen.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <img
                src="/purpose.jpg"
                alt="Skoleprosjekt i Malawi støttet av NHH Aid"
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-gray-50 p-10">
            <h3 className="mb-4 text-2xl font-semibold text-gray-900">Vårt løfte</h3>
            <p className="leading-8">
              Alle driftskostnader NHH Aid har tilfaller Studentforeningen ved NHH. Alle
              pengene vi samler inn går derimot uavkortet til UNICEF sitt
              utdanningsprosjekt i Malawi. Det betyr at støtten fra studenter,
              samarbeidspartnere og givere går direkte til prosjektet, og ikke til
              administrasjon.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 ring-1 ring-gray-200 md:p-10">
            <h3 className="mb-6 text-3xl font-bold text-gray-900">Et langsiktig samarbeid</h3>
            <p className="mb-4 leading-8">
              I 2018 inngikk NHH Aid et nytt samarbeid med UNICEF om prosjektet som fikk
              navnet "Education for Malawi". Prosjektet har et bredt perspektiv som
              strekker seg utover bygging av skoler og utdanning av lærere, og arbeider
              for å sikre nødvendige rammer for et godt læringsmiljø.
            </p>
            <p className="leading-8">
              I 2023 ble det besluttet å videreføre dette prosjektet. Det betyr at NHH
              Aid også i årene fremover skal bidra til å styrke utdanningsmulighetene i
              Malawi gjennom et samarbeid som er langsiktig, målrettet og forankret i
              studentengasjement.
            </p>
          </div>

          <div className="text-center">
            <Link to="/kontakt" className="btn-primary px-10 py-4 text-lg">
              Kontakt oss
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FormalSamarbeid
