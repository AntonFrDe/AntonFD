// Types JSX des 4 éléments SVG de y2k.js (attributs passés en chaîne, comme en HTML).
import type { HTMLAttributes } from 'react'

type El<P> = HTMLAttributes<HTMLElement> & P

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'chrome-star': El<{ points?: string; inner?: string; holo?: string }>
      'wire-sphere': El<{ meridians?: string; lat?: string; tilt?: string }>
      'pixel-art': El<{ art: string; label?: string }>
      'wave-form': El<{ bars?: string }>
    }
  }
}
