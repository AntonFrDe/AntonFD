import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { vars } from '../y2k/vars'

// Arrière-plan fixe qui défile beaucoup plus lentement que la page : le contenu semble flotter devant.
function Backdrop() {
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const far = useTransform(scrollYProgress, [0, 1], [0, -160])
  const mid = useTransform(scrollYProgress, [0, 1], [0, -420])
  const spin = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div style={still ? undefined : { y: far, rotate: spin }} className="absolute -right-[12vw] top-[6vh] w-[60vw] max-w-[760px] opacity-20">
        <wire-sphere meridians="12" lat="10" tilt=".28" />
      </motion.div>
      <motion.div style={still ? undefined : { y: far }} className="absolute -left-[8vw] top-[70vh] w-[34vw] max-w-[420px] opacity-15">
        <wire-sphere meridians="8" lat="7" />
      </motion.div>
      <motion.div style={still ? undefined : { y: mid }} className="absolute inset-x-0 top-0 h-[160vh]">
        <span className="flare" style={vars({ '--x': '14%', '--y': '22%', '--s': '150px', '--c': '#b49bff' })} />
        <span className="flare" style={vars({ '--x': '86%', '--y': '48%', '--s': '110px', '--c': '#8fe9ff', '--d': '-1.5s' })} />
        <span className="flare" style={vars({ '--x': '30%', '--y': '88%', '--s': '90px', '--c': '#ff9fd6', '--d': '-3s' })} />
      </motion.div>
    </div>
  )
}

export default Backdrop
