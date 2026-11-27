import { useState, useEffect } from 'react'
import Preloader from './components/Preloader'
import Backdrop from './components/Backdrop'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Diagnostics from './components/Diagnostics'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <Preloader />

  return (
    <div className="relative">
      <Backdrop />
      <Navigation />
      {/* clip (pas hidden) : coupe les calques qui glissent hors écran sans casser le sticky */}
      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <Projects />
        <Diagnostics />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
