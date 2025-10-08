import { Link } from 'react-router-dom'

const Aksjonuken = () => {
  const program = [
    {
      day: 'Mandag',
      date: '15. september',
      activities: [
        'KICK OFF I BED1 - kl. 14.00',
        'CASINONIGHT - kl. 18.00'
      ]
    },
    {
      day: 'Tirsdag',
      date: '16. september',
      activities: [
        'BEER MILE - kl. 12.00'
      ]
    },
    {
      day: 'Onsdag',
      date: '17. september',
      activities: [
        'PwC BALLONGSLIPP - kl. 12.00',
        'PUB QUIZ - kl. 18.00'
      ]
    },
    {
      day: 'Torsdag',
      date: '18. september',
      activities: [
        'LØP FOR MALAWI + STRAVA - kl. 12.00'
      ]
    },
    {
      day: 'Fredag',
      date: '19. september',
      activities: [
        'BILLETTSLIPP - kl. 10.00',
        'KANONBALL-TURNERING - kl. 12.00'
      ]
    },
    {
      day: 'Lørdag',
      date: '20. september',
      activities: [
        'INTERNAFTEN'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero section */}
      <section 
        className="relative py-24 md:py-28 lg:py-32 min-h-[60vh] md:min-h-[65vh] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/ActionWeekHero.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
              Aksjonuken 2025
            </h1>
            <p className="text-xl text-white max-w-3xl mx-auto drop-shadow-md">
              Vår årlige aksjonsuke for å samle inn midler til utdanning for barn i Malawi. 
              Aksjonuken 2025 løper fra 15. til 20. september med spennende aktiviteter hver dag.
            </p>
          </div>
        </div>
      </section>

      {/* Record highlight */}
      <section className="py-10 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 to-white shadow">
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-brand-100 rounded-full opacity-40"></div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-100 rounded-full opacity-40"></div>
            <div className="relative flex items-start gap-4 p-6 md:p-8">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-md">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15 3H9v4H5v6c0 3.866 3.582 7 8 7s8-3.134 8-7V7h-4V3h-2zm2 4h2v6c0 3.309-3.14 6-7 6s-7-2.691-7-6V7h2v2h10V7zM9 5h6v2H9V5z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                  Rekord 2024: 1,6 millioner NOK innsamlet
                </h3>
                <p className="text-gray-700 text-lg">
                  NHHAid-studenter satte ny rekord i 2024 og samlet inn 1,6 millioner kroner til utdanning
                  for barn i Malawi – en fantastisk innsats fra hele NHH-miljøet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auction packages section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Auktion på Internaften
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Lørdag 20. september arrangeres auktion med fantastiske pakker. 
              Scroll for å se alle tilbudene!
            </p>
          </div>
          
          {/* Horizontal scrolling packages */}
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-6 min-w-max">
              {/* Package 1: US Navy Seal */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">US. NAVY SEAL</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Roundtrip flight to Washington DC via Lufthansa Airlines for 2 people (30 Oct- 02. Nov)</li>
                    <li>• Arranged tours with guide to the major monuments in DC</li>
                    <li>• Special tours include: The US Capital, Andrews Air Force Base</li>
                    <li>• Tickets to NBA game</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: UVURDERLIG
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 2: Fashion Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">FASHIONPAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• MAWEI, KASHMIRPLAGG (5000KR GAVEKORT)</li>
                    <li>• NØSTE, ULLFLEECE</li>
                    <li>• 4X GAVEKORT PÅ RESTURANTER I FURSETGRUPPEN (4000KR)</li>
                    <li>• SCABAL, JAKKE OG HETTEGENSER</li>
                    <li>• BLÆST, 2X SYNES JAKKE, 2X KLIPRA PANT (12500KR)</li>
                    <li>• REGATTA 2X OCEAN FLYTEJAKKE (5000KR)</li>
                    <li>• WE NORWEGIANS, EN DAME- OG EN HERREGENSER (3500KR)</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 35000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 3: Wellness Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">VELVÆRE OG VERDIER PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• MIDDAG MED UNICEF GENERALSEKRÆTER I NORGE</li>
                    <li>• 2 DOBBELTROM I TO NETTER SCANDIC HOTEL NORGE</li>
                    <li>• DININGSIX, VELG MELLOM SMAKSOPPLEVELSER</li>
                    <li>• BRUN OG BLID GAVEKORT (1000KR)</li>
                    <li>• NEGLEPAKKE DEPEND (1500KR)</li>
                    <li>• BONNIE FRISØRKLIPP (750KR)</li>
                    <li>• SPA MED KLASSISK MASSASJE (1500KR)</li>
                    <li>• HEIT SAUNA GAVEKORT (500KR)</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 35000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 4: Vestlandspakken */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-blue-600 mb-4">VESTLANDSPAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Overnight stay at Clarion, 2 nights</li>
                    <li>• 10 tickets to ÅFK match (2500kr)</li>
                    <li>• 10 tickets to Brann-Lyn (Women's team)</li>
                    <li>• "Vors på OP" + Two cases of beer from Optimum</li>
                    <li>• Sporty Training Center: 12-month membership + 2 PT-clips</li>
                    <li>• NF Kino, 6 tickets</li>
                    <li>• Høyt og Lavt indoor for 2 people (500kr)</li>
                    <li>• Paintball for 8 people (2800kr)</li>
                    <li>• Kayak introductory course for 2 people (1100kr)</li>
                    <li>• Gift card for Neumann Bygg (3000kr)</li>
                    <li>• Gift card for Åsane Bowling</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 40000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 5: Football Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-green-600 mb-4">FOTBALLPAKKEN</h3>
                  <p className="text-sm text-gray-500 mb-3">For supportere og sosialgjengere</p>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Signed national team jersey from the entire national team</li>
                    <li>• 4 tickets to Atletico Madrid - Osasuna on Oct 18</li>
                    <li>• 4 tickets to a private national team match against New Zealand</li>
                    <li>• 2 youth flight tickets Bergen - Madrid via Oslo</li>
                    <li>• Scandic Holberg in Oslo Oct 13-15 for 4 people</li>
                    <li>• Gift card for Olivia, choice of pizza or pasta for 2 people</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 50000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 6: Sangria Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-purple-600 mb-4">SANGRIA PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• An appearance with Sangria at a chosen time</li>
                    <li>• "Forbrødring med Sangria"</li>
                    <li>• 10 free drinks from the bar</li>
                    <li>• 3 fast passes for "Langs"</li>
                    <li>• Reformer Pilates Package (2 classes, pilates sweater, and pilates socks)</li>
                    <li>• 2 gift cards worth 1000kr each for Follestad</li>
                    <li>• 1 ski pass for Voss Resort</li>
                    <li>• 2 round-trip tickets for Ulriksbanen</li>
                    <li>• 5 entrance tickets to ADO</li>
                    <li>• 2 gift cards for Grieghallen</li>
                    <li>• 5 lunch gift cards for Egon</li>
                    <li>• 2 gift cards for Paint and Sip</li>
                    <li>• Gift card worth 500kr for Los Tacos</li>
                    <li>• 3 hotel breakfasts at Thon Hotel Orion</li>
                    <li>• 2 hotel breakfasts at Clarion Hotel Bergen</li>
                    <li>• Gift card worth 250kr for Escape Hunt Bergen</li>
                    <li>• 3 gift boxes from Kavli</li>
                    <li>• 2 gift cards for "Lil Fangene på fartet"</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: Uvurderlig
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 7: Svæveru Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-blue-600 mb-4">SVÆVERU PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• 2 cruise tickets to Preikestolen (1600 KR)</li>
                    <li>• 10 tickets for Fjordline Cruise (6000 KR)</li>
                    <li>• 2 tickets to "Fangene på Fortet" Bergen (700 KR)</li>
                    <li>• 6 tickets to "Fangene på Fortet" Oslo (1920 KR)</li>
                    <li>• 1 gift card for Høyt og Lavt Bergen (500 KR)</li>
                    <li>• 2 fast track passes for Maus for 5 evenings</li>
                    <li>• 8 tickets to Svæveru's 75th Anniversary Revue (1800 KR)</li>
                    <li>• Gift card for EIK (3000 KR)</li>
                    <li>• 4x a year's subscription to Fish Buddy (2000 KR)</li>
                    <li>• 1x lifetime subscription to Fish Buddy (1000 KR)</li>
                    <li>• Optional lunch for 2 at the Rector's office</li>
                    <li>• Drink course with SØ(R)</li>
                    <li>• Performance by Svæveru</li>
                    <li>• 4 VIP tickets to "Raske Menn" in Spring 2026</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: Uvurderlig
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 8: Adrenaline Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-red-600 mb-4">ADRENALINPAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Signed cycling jersey by Edvald Boasson Hagen</li>
                    <li>• Hotel for three people at Scandic Voss, 2 nights</li>
                    <li>• 3x gift cards for rafting from Voss Active</li>
                    <li>• 2x gift cards for tandem jump from Skydive Voss</li>
                    <li>• 2x Folgefonna glacier guide course</li>
                    <li>• 6x gondola tickets (round trip) from Voss Resort</li>
                    <li>• Gift card for up to 2500 KR for car rental from Hertz</li>
                    <li>• 2x festival passes for Ekstremsportveko (2590 KR)</li>
                    <li>• Kickboxing group session</li>
                    <li>• Dog sledding in Geilo and after-ski/lunch (2 people, 500 KR)</li>
                    <li>• 4x Langedrag gift cards for single tickets (2000 KR)</li>
                    <li>• Backpack with Bryggeloftet logo</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 43000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 9: UKEN Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-blue-600 mb-4">UKEN-PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Suite with sea view on UKENcruise</li>
                    <li>• 2x VIP wristbands (UKEN GULL)</li>
                    <li>• Drink set (bartender package: mixer, shaker, syrups, and cocktail bar)</li>
                    <li>• 20x fast track passes at Old Irish</li>
                    <li>• Name your own drink in Campus</li>
                    <li>• FUKEN wall you can paint</li>
                    <li>• 20x tokens for FUKEN</li>
                    <li>• VIP - UKEtelt (UKEN tent) for four arrangements</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 35300kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 10: KKU Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-brown-600 mb-4">KKU-PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• ØLSMAKING 7 FJELL FOR 2</li>
                    <li>• BAREKSTEN (GIN): OMVISNING FOR 8</li>
                    <li>• ENKELT/DOBBELT ROM PÅ THON HOTEL ROZENKVARTS, EN HELG</li>
                    <li>• TANDEMHOPP - VOSS SKYDIVE</li>
                    <li>• HOLMENKOLLEN ZIP-LINE</li>
                    <li>• BIBLOTEKET BORDPAKKE MED DRIKKE</li>
                    <li>• 50 FAST TRACK PÅ OLD IRISH</li>
                    <li>• 10 KLIPP I KLUBBEN</li>
                    <li>• BED1 KOMPEDIUMET TIL MORTEN REIN</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 45000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 11: Dirmus Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">DIRMUS-PAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• Helikopterturer til 4 personer i 15 min</li>
                    <li>• Overnatting 2 personer på Opus</li>
                    <li>• Gavekort til hotellfrokost til 2 på Opus XVI</li>
                    <li>• 3 gavekort til fellesbadstu med Bergen Laugarlag</li>
                    <li>• To billetter til Brann-Fredrikstad 28. september</li>
                    <li>• 2 Billetter til Bergen filharmoniske Orkester</li>
                    <li>• FIRE billetter til valgfri familiekonsert eller TO billetter til valgfri symfonikonsert</li>
                    <li>• 2 gavekort på minigolf til 4 personer - Bergen Camping</li>
                    <li>• 2 Gavekort til 1 time i karaoke rommet - Bergen Camping</li>
                    <li>• Mini workshop til det går bra studio til en person</li>
                    <li>• Gavekort 1 person paint on pots</li>
                    <li>• 2 Gavekort til en person på fangene på fartet</li>
                    <li>• Gavekort til 2 personer på høyt under taket klatresenter</li>
                    <li>• En inngangsbillett på høyt og lavt</li>
                    <li>• Fire inngang til akvariet</li>
                    <li>• Gavekort 2 personer på Bergen Fjordcruise</li>
                    <li>• 10-15 oktoberfest opsjoner</li>
                    <li>• Lunsj med Trude Dreveland</li>
                    <li>• EN gratis stor pizza på peppes</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: ca. 30000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 12: PwC Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-black mb-2">PWC-PAKKEN</h3>
                  <p className="text-sm text-gray-500 mb-3">OVERNATTING PÅ HOTEL ULLENSVANG</p>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• 4 stjerners hotel i vakreste Hardangerfjorden</li>
                    <li>• Frokost inkludert</li>
                    <li>• Dagens Middag</li>
                    <li>• Tilgang til Ullensvang fjordbad</li>
                    <li>• Sidersmaking på en lokal sidegård</li>
                    <li>• To biler med hyre</li>
                    <li>• En natt, 4 rom, plass til 8 personer</li>
                    <li>• Oktober/november 2025 eller mars/april 2026</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 30000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 13: Kjernestyret Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">KJERNESTYRETPAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• TO NETTER PÅ FLOTTESTE SOLHYTTEN PÅ AUSTEVOLL</li>
                    <li>• HELE 22 SENGEPLASSER</li>
                    <li>• 2X SUV MED HYRE BIL</li>
                    <li>• KASTE VANNBALLONGER PÅ MATHIAS</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: 40000kr
                    </span>
                  </div>
                </div>
              </div>

              {/* Package 14: Sjøkrigsskolen Package */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 min-w-[350px] max-w-[350px] h-[550px] flex flex-col">
                <div className="p-6 flex flex-col h-full">
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">SJØKRIGSSKOLENPAKKEN</h3>
                  <ul className="space-y-2 text-gray-700 text-sm flex-grow overflow-y-auto max-h-[350px]">
                    <li>• IOSTK BILLETTER TIL DUUS 2026</li>
                    <li>• VORS MED RNNA BC PÅ SJØKRIGSSKOLEN</li>
                    <li>• BLI PLUKKET OPP OG KJØRE SNØBJØRN</li>
                    <li>• SKYTING MED GLOCK OG HK416</li>
                    <li>• 5 BILLETTER TIL SJEFENS BALL 2026 MED VINPAKKE OG TRERETTERS</li>
                  </ul>
                  <div className="mt-4 flex justify-end flex-shrink-0">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      VERDI: UVURDELIG
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Ukesprogram
          </h2>
          
          <div className="space-y-8">
            {program.map((day, index) => (
              <div key={index} className="card">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {day.day}
                  </h3>
                  <span className="text-brand-600 font-medium">
                    {day.date}
                  </span>
                </div>
                <div className="space-y-2">
                  {day.activities.map((activity, activityIndex) => (
                    <div key={activityIndex} className="flex items-start">
                      <div className="flex-shrink-0 w-2 h-2 bg-brand-600 rounded-full mr-3 mt-2"></div>
                      <p className="text-gray-700">{activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Bli frivillig!
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Vi trenger frivillige som vil hjelpe til med å arrangere og gjennomføre 
              Aksjonuken. Dette er en flott mulighet til å bidra til utdanning for 
              barn i Malawi og gjøre en forskjell.
            </p>
            <div className="bg-white rounded-xl p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Hva kan du bidra med?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center mr-3 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Arrangement og koordinering</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center mr-3 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Praktisk hjelp under arrangementer</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center mr-3 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Markedsføring og kommunikasjon</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center mr-3 mt-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-700">Netværksbygging og kontakt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-brand-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Meld deg som frivillig
          </h2>
          <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            Bli med oss i å arrangere Aksjonuken 2025! Dette er en flott mulighet 
            til å bidra til utdanning for barn i Malawi og gjøre en forskjell.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/kontakt" 
              className="bg-white text-brand-500 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Meld deg som frivillig
            </Link>
            <Link 
              to="/om-oss" 
              className="border-2 border-white text-white hover:bg-white hover:text-brand-500 font-medium py-3 px-8 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-500"
            >
              Les mer om oss
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Aksjonuken
