const Team = () => {
  return (
    <div className="min-h-screen bg-white">
      <section
        className="relative min-h-[60vh] py-24 md:min-h-[65vh] md:py-28 lg:py-32"
        style={{
          backgroundImage: 'url("/Team bilde.JPG")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/45"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-6 text-4xl font-bold text-white drop-shadow-lg md:text-5xl">
              Studentene
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-white drop-shadow-md">
              Styret for 2025 består av leder og seksjonsledere. Sammen er vi en
              ambisiøs og målrettet gjeng på åtte studenter som ønsker å gjøre vårt beste
              for å hjelpe dem som trenger det mest og videreføre det imponerende arbeidet
              til NHH Aid.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="mx-auto max-w-7xl px-4 leading-8 text-gray-700 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-gray-900">Et team på 52 studenter</h2>
              <p>
                Hver seksjon består også av flere funksjonærer, og i alt består NHH Aid
                av 52 engasjerte studenter. Sammen står vi for planlegging,
                gjennomføring og oppfølging av arbeidet som gjør at organisasjonen kan
                samle inn betydelige beløp til UNICEF år etter år.
              </p>
              <p className="mt-4">
                Hvert år reiser styret i NHH Aid sammen med UNICEF til Malawi for å
                besøke prosjektene og lokalsamfunnene som støtten går til. Gjennom møter
                med elever, lærere og familier får vi et unikt innblikk i hvordan
                arbeidet skaper konkrete muligheter og varige endringer.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-2xl font-semibold text-gray-900">Vårt ansvar</h3>
              <p>
                Intensjonen med vervet er å forvalte både tradisjonen og ansvaret som
                følger med NHH Aid. Vi arbeider for å kombinere studentengasjement med
                solid prosjektforankring, slik at støtten til Malawi får størst mulig
                effekt og at organisasjonen fortsetter å være en viktig del av
                studentmiljøet ved NHH.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">Styret 2025</h2>
            <p className="text-lg text-gray-600">
              Leder og seksjonsledere som leder NHH Aid gjennom året.
            </p>
          </div>

          <figure className="mb-4">
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-xl">
              <img
                src="/teamLeaders.jpg"
                alt="Styret i NHH Aid 2025"
                className="h-auto w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="mt-3 px-4 text-center text-sm text-gray-600">
              Fredrik Elsebutangen, Theodor Rivrud Godvik, Fredrik Espedal Jensen, Ane
              Øvrelid Solås, Julia Hegg, Kristian Elias Anke Koppang, Marthine Strømnes,
              Peder Klevjer Aasebø
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900">Aksjonsukestyret 2025</h2>
            <p className="text-lg text-gray-600">
              Funksjonærer og styre utgjør sammen årets Aksjonsukestyre.
            </p>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
            <img
              src="/teamPhoto.jpg"
              alt="Hele NHH Aid-teamet"
              className="h-auto w-full object-cover bg-gray-50"
              loading="eager"
              decoding="async"
            />
            <figcaption className="p-4 text-center text-sm text-gray-600">
              NHH Aid 2025
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  )
}

export default Team
