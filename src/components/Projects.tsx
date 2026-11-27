import { Layer, Reveal, SectionTitle } from './Depth'
import { vars } from '../y2k/vars'
import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from './Hero'

interface Project {
  id: string
  title: string
  description: string
  stack: string[]
  category: 'pro' | 'stud'
  visual: 'star' | 'cd' | 'smiley' | 'orbs' | 'planet' | 'sphere'
  github?: string
  site?: string
}

const projects: Project[] = [
  {
    id: 'MOD_01',
    title: 'Nexus',
    description: "Studio local-first pour concevoir, lancer et déboguer des workflows d'agents IA. Inclut un mod Claude Code façon n8n qui orchestre des agents Claude et des modèles locaux Ollama.",
    stack: ['Python', 'TypeScript', 'Claude Agent SDK', 'Ollama'],
    category: 'pro',
    visual: 'star',
    github: 'https://github.com/AntonFrDe/Nexus-Ai'
  },
  {
    id: 'MOD_02',
    title: 'AI Video Parser',
    description: "Analyse automatique de vidéos et d'audio : transcription, résumé par IA, puis note injectée directement dans Obsidian.",
    stack: ['Python', 'LLM', 'Obsidian'],
    category: 'pro',
    visual: 'cd'
  },
  {
    id: 'MOD_03',
    title: 'Mgym',
    description: "Site d'une association de gym, entièrement administrable : activités, planning, événements et blog édités depuis un CMS, avec prévisualisation en direct.",
    stack: ['Next.js', 'Sanity', 'Netlify'],
    category: 'pro',
    visual: 'smiley',
    site: 'https://mgym.fr'
  },
  {
    id: 'STUD_01',
    title: 'SensAI',
    description: "Assistant IA 100 % local sur Ollama, décliné en coach de poker : parcours d'exercices, calcul de cotes via des outils MCP maison et comparaison de modèles.",
    stack: ['Python', 'TypeScript', 'Ollama', 'MCP'],
    category: 'stud',
    visual: 'orbs',
    github: 'https://github.com/AntonFrDe/SensAI'
  },
  {
    id: 'STUD_02',
    title: 'Zappy',
    description: "Jeu réseau multi-équipes : serveur en C, interface graphique SFML en C++ et IA autonome en Python, reliés par un protocole TCP.",
    stack: ['C', 'C++ / SFML', 'Python', 'TCP'],
    category: 'stud',
    visual: 'planet',
    github: 'https://github.com/AntonFrDe/zappy'
  },
  {
    id: 'STUD_03',
    title: 'Wolf3D',
    description: "Moteur de raycasting façon Wolfenstein 3D écrit en C avec CSFML : rendu 3D, HUD, menus, sons et tir.",
    stack: ['C', 'CSFML', 'Raycasting'],
    category: 'stud',
    visual: 'sphere',
    github: 'https://github.com/AntonFrDe/wolf3d'
  },
]

function Visual({ kind }: { kind: Project['visual'] }) {
  switch (kind) {
    case 'star': return <chrome-star points="8" className="w-20" />
    case 'cd': return <span className="cd block w-24" />
    case 'smiley': return <pixel-art art="smiley" label="Smiley pixel" style={vars({ '--px': '6px' })} />
    case 'planet': return <pixel-art art="planet" label="Planète pixel" style={vars({ '--px': '6px' })} />
    case 'sphere': return <wire-sphere meridians="10" lat="8" className="w-24 text-lilac" />
    case 'orbs':
      return (
        <span className="flex gap-3">
          {[0, 2, 5].map(n => <span key={n} className="orb w-12" style={vars({ '--n': n })} />)}
        </span>
      )
  }
}

function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="wrap">
        <SectionTitle lines={['Selected', 'Projects']} />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            // Colonne du milieu décalée : la grille se « détache » en défilant
            <Layer key={project.id} depth={i % 3 === 1 ? 0.35 : -0.1}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <article className="panel group transition-colors hover:border-white/40 h-full">
                  <header>
                    <h3>{project.id}</h3>
                    <b>{project.category === 'pro' ? 'Professional' : 'Student'}</b>
                  </header>

                  <div className="thumb">
                    <Layer depth={0.5} rotate={project.visual === 'star' ? 45 : 0} className="transition-transform duration-500 group-hover:scale-110">
                      <Visual kind={project.visual} />
                    </Layer>
                  </div>

                  <h4 className="display mt-1 text-[22px] leading-none">{project.title}</h4>
                  <p className="prose-y2k">{project.description}</p>

                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <li key={tech} className="chip">{tech}</li>
                    ))}
                  </ul>

                  {(project.github || project.site) && (
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--line)] pt-3">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="chip gap-1.5 no-underline hover:text-ink">
                          <GitHubIcon /> Code
                        </a>
                      )}
                      {project.site && (
                        <a href={project.site} target="_blank" rel="noreferrer" className="chip gap-1.5 no-underline hover:text-ink">
                          <ExternalLink size={12} /> Site
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            </Layer>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

