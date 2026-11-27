import { Mail, MapPin } from 'lucide-react'
import { Layer, Reveal } from './Depth'
import { vars } from '../y2k/vars'
import photo from '../assets/anton.png'

// Logos de marque en SVG inline : lucide v1 n'en fournit plus.
export const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0 fill-current">
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
  </svg>
)
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 shrink-0 fill-current">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
)

export const EMAIL = 'anton.franc-delbourg@epitech.eu'

const links = [
  { href: 'https://github.com/AntonFrDe', icon: <GitHubIcon />, label: 'AntonFrDe', service: 'GitHub' },
  { href: 'https://www.linkedin.com/in/anton-franc-delbourg-914396348/', icon: <LinkedInIcon />, label: '@anton-franc-delbourg', service: 'LinkedIn' },
  { href: `mailto:${EMAIL}`, icon: <Mail size={14} className="shrink-0" />, label: EMAIL, service: null },
]

// Carte identité façon lecteur MP3 de l'affiche : titre de piste, photo détourée dans un cadre, liens.
function IdentityPlayer() {
  return (
    <aside className="panel gap-3 p-4" aria-label="Identité et liens">
      <header>
        <h2 className="normal-case">Anton_Franc-Delbourg</h2>
      </header>
      <small className="flex items-center gap-1 text-mist">
        <MapPin size={11} /> Toulouse 31000 // Paris
      </small>

      <div className="photo-frame relative aspect-square w-full overflow-hidden">
        {/* la photo dépasse en bas : la parallaxe (±18px) ne découvre jamais de vide */}
        <Layer depth={0.15} className="absolute inset-x-0 top-[4%] -bottom-8">
          <img src={photo} alt="Photo d'Anton Franc-Delbourg" className="size-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(40,20,110,.55)]" />
        </Layer>
      </div>

      <span className="tag self-start">Available for internship / freelance</span>

      {/* grid-cols-1 = minmax(0,1fr) : une ligne longue (email) ne peut plus élargir la colonne au-delà de la carte */}
      <ul className="choices grid-cols-1 gap-1.5">
        {links.map(l => (
          <li key={l.href}>
            <a
              href={l.href}
              className="gap-2.5 normal-case tracking-normal"
              aria-label={l.service ? `${l.service} : ${l.label}` : undefined}
              {...(l.service ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {l.icon}
              <span className="min-w-0 truncate opacity-100">{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

// Blob chrome liquide (même tracé que l'affiche aero-ui/y2k.html), dégradés partagés de y2k.js.
function Blob() {
  return (
    <svg className="blob" viewBox="0 0 340 300" aria-hidden="true">
      <defs>
        <path id="hero-blob" d="M96 70C128 18 214 22 230 78C292 76 306 150 258 176C276 234 200 262 166 224C128 262 56 244 74 190C18 178 26 98 96 70Z" />
      </defs>
      <use href="#hero-blob" fill="url(#y2k-glass)" stroke="url(#y2k-chrome-d)" strokeWidth="28" strokeLinejoin="round" />
      <use href="#hero-blob" fill="none" stroke="url(#y2k-holo)" strokeWidth="28" opacity=".45" />
      <use href="#hero-blob" fill="none" stroke="#fff" strokeWidth="8" strokeOpacity=".2" transform="translate(-4 -5)" />
      <use href="#hero-blob" fill="none" stroke="#fff" strokeWidth="2.5" strokeOpacity=".85" transform="translate(-6 -8)" />
      <use href="#hero-blob" fill="none" stroke="#0b0916" strokeWidth="3" strokeOpacity=".55" transform="translate(6 8)" />
    </svg>
  )
}

function Bubble({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="-1 -1 2 2" aria-hidden="true">
      <circle r=".97" fill="url(#y2k-bubble)" stroke="#fff" strokeOpacity=".35" strokeWidth=".03" />
    </svg>
  )
}

function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* Calques détachés : chacun défile à sa vitesse */}
      <Layer depth={-0.8} rotate={8} className="absolute right-[-4%] top-[10%] w-[min(52vw,560px)] opacity-90 max-lg:opacity-35">
        <Blob />
      </Layer>
      <Layer depth={1.6} rotate={60} className="absolute right-[30%] top-[62%] w-[clamp(56px,8vw,110px)]">
        <chrome-star points="4" />
      </Layer>
      <Layer depth={2.4} className="absolute right-[8%] top-[18%] w-[clamp(36px,4vw,56px)] max-md:hidden">
        <Bubble className="w-full" />
      </Layer>
      <Layer depth={3} className="absolute right-[4%] top-[46%] w-6">
        <Bubble className="w-full" />
      </Layer>
      <Layer depth={1.2} className="absolute left-[4%] top-[18%] w-10 max-md:hidden">
        <span className="orb" style={vars({ '--n': 3 })} />
      </Layer>

      {/* Titre + intro à gauche, carte photo à droite (empilés sous lg) */}
      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="@container">
          <p className="mb-4 flex items-center gap-1 text-mist">
            <MapPin size={11} /> Toulouse, France // 31000
          </p>
          <h1 className="chrome-text display mb-8 text-[11.5cqi] md:text-[12.5cqi]">
            <Layer as="span" x={0.2}>Software</Layer>
            <Layer as="span" x={-0.2} className="md:pl-[6cqi]">Engineer</Layer>
          </h1>
          <Reveal>
            <p className="prose-y2k max-w-xl text-[15px]">
              Étudiant en ingénierie logicielle à <strong>Epitech (3e année)</strong>. Spécialisé en{' '}
              <strong className="text-cyan">automatisation & intégration IA</strong>. Polyvalent et passionné par les nouvelles stacks, je
              conçois des architectures full-stack optimisées pour l'intelligence artificielle.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-chrome">Voir les projets</a>
              <a href="#contact" className="btn-chrome ghost">Me contacter</a>
            </div>
          </Reveal>
        </div>

        <Layer depth={0.4} className="w-full max-w-[380px] justify-self-center">
          <Reveal delay={0.15}>
            <IdentityPlayer />
          </Reveal>
        </Layer>
      </div>
    </section>
  )
}

export default Hero
