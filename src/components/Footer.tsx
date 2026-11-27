import { Mail } from 'lucide-react'
import { EMAIL } from './Hero'

function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--line)] py-10">
      <div className="wrap grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <p className="text-mist">
          Built with React / y2k.css / coffee
          <br />
          System_stable
        </p>
        <div className="grid justify-items-center gap-2">
          <span className="barcode w-40" />
          <span className="text-mist">&copy; 2026 — AF.2026</span>
        </div>
        <div className="flex gap-2 md:justify-end">
          <a href="https://github.com/AntonFrDe" target="_blank" rel="noreferrer" className="chip no-underline hover:text-ink">GH</a>
          <a href="https://www.linkedin.com/in/anton-franc-delbourg-914396348/" target="_blank" rel="noreferrer" className="chip no-underline hover:text-ink">IN</a>
          <a href={`mailto:${EMAIL}`} className="chip no-underline hover:text-ink" aria-label="Email">
            <Mail size={12} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
