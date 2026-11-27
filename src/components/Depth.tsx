import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type CSSProperties, type ReactNode } from 'react'

type LayerProps = {
  depth?: number
  x?: number
  rotate?: number
  as?: 'div' | 'span'
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

// Calque détaché du fond : pendant qu'il traverse l'écran il glisse de ±depth×120px en y, ±x×80px en x, ±rotate°.
// depth > 0 : plus rapide que la page (premier plan) ; depth < 0 : plus lent (il reste « derrière »).
export function Layer({ depth = 0, x = 0, rotate = 0, as = 'div', className, style, children }: LayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const ty = useTransform(p, [0, 1], [depth * 120, depth * -120])
  const tx = useTransform(p, [0, 1], [x * 80, x * -80])
  const tr = useTransform(p, [0, 1], [-rotate, rotate])
  const C = (as === 'span' ? motion.span : motion.div) as typeof motion.div
  return (
    <C ref={ref} className={className} style={still ? style : { ...style, y: ty, x: tx, rotate: tr }}>
      {children}
    </C>
  )
}

// Entrée en scène : le bloc remonte de la profondeur (incliné, réduit) et se pose à plat, une seule fois.
export function Reveal({ delay = 0, className, children }: { delay?: number; className?: string; children: ReactNode }) {
  const still = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 64, scale: 0.94, rotateX: 18 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  )
}

// Titre de section : deux lignes chrome qui glissent en sens opposés au défilement (±16px : reste dans la marge mobile).
export function SectionTitle({ lines }: { lines: [string, string] }) {
  return (
    <header className="mb-12">
      <h2 className="chrome-text display text-[clamp(2rem,8vw,5.5rem)]">
        <Layer as="span" x={-0.2}>{lines[0]}</Layer>
        <Layer as="span" x={0.2}>{lines[1]}</Layer>
      </h2>
    </header>
  )
}
