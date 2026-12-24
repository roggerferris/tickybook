import { useState } from 'react'
import { useEditableData } from './hooks/useEditableData'
import { getToken, setToken as saveToken, clearToken } from './lib/session'
import { withBase } from './lib/paths'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import Services from './components/Services'
import FaresSection from './components/FaresSection'
import OffersCarousel from './components/OffersCarousel'
import ToursGrid from './components/ToursGrid'
import WhyChooseUs from './components/WhyChooseUs'
import AboutLocations from './components/AboutLocations'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import WhatsAppFloatButton from './components/WhatsAppFloatButton'
import LoginModal from './components/admin/LoginModal'
import AdminPanel from './components/admin/AdminPanel'

function App() {
  const [config, setConfig] = useEditableData(withBase('/data/config.json'), null)
  const [tours, setTours] = useEditableData(withBase('/data/tours.json'), [])
  const [offers, setOffers] = useEditableData(withBase('/data/offers.json'), [])
  const [fares, setFares] = useEditableData(withBase('/data/fares.json'), [])

  const [token, setToken] = useState(() => getToken())
  const [loginOpen, setLoginOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)

  const handleOwnerClick = () => {
    if (token) setPanelOpen(true)
    else setLoginOpen(true)
  }

  const handleLoginSuccess = (newToken) => {
    saveToken(newToken)
    setToken(newToken)
    setLoginOpen(false)
    setPanelOpen(true)
  }

  const handleLogout = () => {
    clearToken()
    setToken(null)
    setPanelOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#fbfaff]">
      <Navbar config={config} />
      <main>
        <Hero config={config} offers={offers} />
        <StatsBar stats={config?.stats} />
        <Services />
        <FaresSection fares={fares} config={config} />
        <ToursGrid tours={tours} config={config} />
        <OffersCarousel offers={offers} config={config} />
        <WhyChooseUs />
        <AboutLocations config={config} />
        <ContactCTA config={config} />
      </main>
      <Footer config={config} onOwnerClick={handleOwnerClick} />
      <WhatsAppFloatButton config={config} />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />
      <AdminPanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        onLogout={handleLogout}
        token={token}
        onAuthExpired={handleLogout}
        fares={fares}
        setFares={setFares}
        tours={tours}
        setTours={setTours}
        offers={offers}
        setOffers={setOffers}
        config={config || {}}
        setConfig={setConfig}
      />
    </div>
  )
}

export default App
