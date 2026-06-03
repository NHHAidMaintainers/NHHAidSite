import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Partners from './pages/Partners'
import FormalSamarbeid from './pages/FormalSamarbeid'
import Team from './pages/Team'
import Aksjonsuken from './pages/Aksjonsuken'
import Kontakt from './pages/Kontakt'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/om-oss" element={<About />} />
            <Route path="/partnere" element={<Partners />} />
            <Route path="/formal-samarbeid" element={<FormalSamarbeid />} />
            <Route path="/team" element={<Team />} />
            <Route path="/aksjonsuken" element={<Aksjonsuken />} />
            <Route path="/kontakt" element={<Kontakt />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
