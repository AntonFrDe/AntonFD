import { Calendar } from 'lucide-react'
import { Layer, Reveal, SectionTitle } from './Depth'
import { vars } from '../y2k/vars'

interface Experience {
  id: string
  title: string
  company: string
  period: string
  description: string[]
}

const experiences: Experience[] = [
  {
    id: 'EXP_01',
    title: 'AI Developer Intern',
    company: 'Quintess // Banque & Assurance',
    period: 'SEPT 2025 — DEC 2025',
    description: [
      'Scoring de risque automobile par IA : Intégration d\'un modèle Mistral (Azure AI Foundry) en C# pour l\'évaluation des risques (incendie, panne, accident) basée sur les VIN.',
      'Pipeline de données : conception d\'un collecteur automatisé (C# / PuppeteerSharp) qui alimente le modèle en caractéristiques techniques des véhicules, sur 80 % des marques commercialisées en France.',
      'Validation sur benchmarks de référence produits par de grands LLM.',
      'Déploiement autonome sur Azure Functions.',
    ],
  },
]

function Timeline() {
  return (
    <section id="experience" className="relative py-28">
      <Layer depth={-1} rotate={12} className="absolute right-[6%] top-[20%] w-[clamp(120px,18vw,240px)] max-md:hidden">
        <wire-sphere meridians="8" lat="7" className="text-lilac" />
      </Layer>
      <Layer depth={1.8} className="absolute right-[24%] bottom-[12%] max-md:hidden">
        <pixel-art art="folder" label="Dossier pixel" style={vars({ '--px': '5px' })} />
      </Layer>

      <div className="wrap">
        <SectionTitle lines={['Work', 'Experience']} />

        <ol className="relative ml-2 max-w-3xl border-l border-[var(--line)] pl-8">
          {experiences.map(exp => (
            <li key={exp.id} className="relative">
              <span className="orb absolute -left-[41px] top-1 w-4" style={vars({ '--n': 4 })} />
              <Reveal>
                <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="display text-[clamp(22px,3vw,32px)] leading-none">{exp.title}</h3>
                    <p className="mt-2 text-cyan">{exp.company}</p>
                  </div>
                  <span className="flex items-center gap-2 text-mist">
                    <Calendar size={12} />
                    {exp.period}
                  </span>
                </div>
                <div className="glass-win">
                  <div className="win-bar">
                    <i /><i /><i />
                    <span className="ml-auto text-mist">{exp.id}.log</span>
                  </div>
                  <ul className="prose-y2k grid gap-3">
                    {exp.description.map(desc => (
                      <li key={desc} className="flex gap-3">
                        <span className="text-lilac" aria-hidden="true">✦</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Timeline
