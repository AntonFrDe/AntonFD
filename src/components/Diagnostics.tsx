import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Layer, Reveal, SectionTitle } from './Depth'
import { vars } from '../y2k/vars'

interface Skill {
  name: string
  level: number
}

interface SkillCategory {
  title: string
  hue: number
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Core_Languages',
    hue: 0,
    skills: [
      { name: 'Python 3.12', level: 80 },
      { name: 'TypeScript', level: 70 },
      { name: 'C', level: 80 },
      { name: 'C++', level: 70 },
      { name: 'C# / .NET', level: 60 },
      { name: 'Bash / Linux', level: 80 },
      { name: 'SQL', level: 60 },
    ],
  },
  {
    title: 'Frontend',
    hue: 2,
    skills: [
      { name: 'React', level: 80 },
      { name: 'Next.js', level: 70 },
      { name: 'Tailwind CSS', level: 80 },
    ],
  },
  {
    title: 'Backend_Data',
    hue: 4,
    skills: [
      { name: 'FastAPI', level: 80 },
      { name: 'SQLite', level: 60 },
      { name: 'Scraping', level: 60 },
    ],
  },
  {
    title: 'AI_ML',
    hue: 6,
    skills: [
      { name: 'LangGraph / LiteLLM', level: 70 },
      { name: 'Azure Foundry', level: 70 },
      { name: 'RAG (Faiss, BM25)', level: 50 },
      { name: 'Local LLMs', level: 60 },
    ],
  },
  {
    title: 'Cloud_DevOps',
    hue: 8,
    skills: [
      { name: 'Docker', level: 60 },
      { name: 'GitHub Actions', level: 60 },
      { name: 'Azure', level: 50 },
      { name: 'Netlify', level: 70 },
    ],
  },
]

function Diagnostics() {
  const [activeTab, setActiveTab] = useState('All')
  const still = useReducedMotion()
  const tabs = ['All', ...skillCategories.map(cat => cat.title)]
  const shown = activeTab === 'All' ? skillCategories : skillCategories.filter(cat => cat.title === activeTab)

  return (
    <section id="stack" className="relative py-28">
      <Layer depth={1.4} rotate={-20} className="absolute left-[6%] top-[12%] max-lg:hidden">
        <pixel-art art="planet" label="Planète pixel" style={vars({ '--px': '5px' })} />
      </Layer>

      <div className="wrap">
        <SectionTitle lines={['Technical', 'Stack']} />

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="index">
              <ul className="choices plain" aria-label="Filtrer par catégorie">
                {tabs.map(tab => (
                  <li key={tab}>
                    <button aria-pressed={activeTab === tab} onClick={() => setActiveTab(tab)}>
                      {tab}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {shown.map((category, i) => (
              <Reveal key={category.title} delay={(i % 2) * 0.1}>
                <div className="panel h-full">
                  <header>
                    <h3 className="flex items-center gap-2">
                      <span className="orb w-3" style={vars({ '--n': category.hue })} />
                      {category.title}
                    </h3>
                    <b>{category.skills.length} mod.</b>
                  </header>
                  <ul className="grid gap-3">
                    {category.skills.map(skill => (
                      <li key={skill.name} className="grid gap-1.5">
                        <div className="flex justify-between">
                          <span>{skill.name}</span>
                          <span className="text-mist">{skill.level}%</span>
                        </div>
                        <span className="track h-1">
                          <motion.i
                            initial={still ? false : { width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                            style={{ width: `${skill.level}%` }}
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Diagnostics
