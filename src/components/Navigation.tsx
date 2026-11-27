import { useState, useEffect } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#hero', label: 'AntonFD' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Me contacter' },
]

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background,border-color] duration-300 ${
        scrolled || mobileMenuOpen ? 'border-[var(--line)] bg-[#07060d]/70 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 text-ink no-underline">
          <chrome-star points="4" className="w-8" />
          <span>Portfolio</span>
        </a>

        <ul className="hidden gap-7 md:flex">
          {navLinks.map(link => (
            <li key={link.href}>
              <a href={link.href} className="text-mist no-underline transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="icon-btn md:hidden"
          aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <ul className="choices wrap pb-4 md:hidden">
          {navLinks.map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMobileMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Avancement de lecture */}
      <motion.i className="holo-bar absolute inset-x-0 -bottom-px h-[2px] origin-left rounded-none" style={{ scaleX: scrollYProgress }} />
    </nav>
  )
}

export default Navigation
