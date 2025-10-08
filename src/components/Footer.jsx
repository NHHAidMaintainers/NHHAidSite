import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo og beskrivelse */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Link to="/" aria-label="NHHAid" className="inline-flex items-center">
                <img 
                  src="/NHHAidlogo.png" 
                  alt="NHHAid logo" 
                  className="h-9 w-auto object-contain"
                  decoding="async"
                  loading="eager"
                />
              </Link>
            </div>
            <p className="text-gray-300 mb-4">
              Vi jobber for å styrke studentmiljøet ved NHH gjennom støtte, 
              samarbeid og frivillighetsarbeid.
            </p>
            {/* Removed independence sentence per requirements */}
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Kontakt</h3>
            <div className="space-y-2 text-gray-300">
                      <p>E-post: infonhhaid@gmail.com</p>
              <p>Telefon: +47 123 45 678</p>
              <p>Adresse: Helleveien 30, 5045 Bergen</p>
            </div>
          </div>

          {/* Lenker */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Hurtiglenker</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/om-oss" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Om oss
                </Link>
              </li>
              <li>
                <Link 
                  to="/formal-samarbeid" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Formål
                </Link>
              </li>
              <li>
                <Link 
                  to="/partnere" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Partnere
                </Link>
              </li>
              <li>
                <Link 
                  to="/aksjonuken" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Aksjonuken
                </Link>
              </li>
              <li>
                <Link 
                  to="/team" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Team
                </Link>
              </li>
              <li>
                <Link 
                  to="/kontakt" 
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex space-x-6 order-1 sm:order-2 mt-0">
            <a 
              href="https://www.instagram.com/nhhaid/?hl=en" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-bold text-sm hover:opacity-90 transition-opacity duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm0 2h10c1.654 0 3 1.346 3 3v10c0 1.654-1.346 3-3 3H7c-1.654 0-3-1.346-3-3V7c0-1.654 1.346-3 3-3zm10 1.5a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z"/>
              </svg>
              Instagram
            </a>
            <a 
              href="https://www.facebook.com/nhhaid/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-bold text-sm hover:opacity-90 transition-opacity duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06C2 17.08 5.657 21.195 10.438 22v-7.01H7.898v-2.93h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.196 2.238.196v2.47h-1.26c-1.243 0-1.63.776-1.63 1.57v1.88h2.773l-.443 2.93h-2.33V22C18.343 21.195 22 17.08 22 12.06z"/>
              </svg>
              Facebook
            </a>
            <a 
              href="https://www.linkedin.com/company/nhhs-aid/posts/?feedView=all" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-bold text-sm hover:opacity-90 transition-opacity duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M19 3H5C3.895 3 3 3.895 3 5v14c0 1.105.895 2 2 2h14c1.105 0 2-.895 2-2V5c0-1.105-.895-2-2-2zM8.339 18.338H6V9.75h2.339v8.588zM7.169 8.575a1.345 1.345 0 110-2.69 1.345 1.345 0 010 2.69zM18 18.338h-2.338V13.99c0-1.035-.018-2.365-1.44-2.365-1.442 0-1.663 1.127-1.663 2.289v4.424H10.222V9.75h2.242v1.17h.032c.312-.59 1.077-1.214 2.218-1.214 2.37 0 2.786 1.561 2.786 3.588v5.044z"/>
              </svg>
              LinkedIn
            </a>
          </div>
          <p className="text-gray-400 text-sm order-2 sm:order-1 mt-4 sm:mt-0">
            © {currentYear} NHHAid. Alle rettigheter forbeholdt.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
