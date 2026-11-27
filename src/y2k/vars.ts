import type { CSSProperties } from 'react'

// Variables CSS de la lib (--x, --n, --c…) en style inline : CSSProperties ne les connaît pas.
export const vars = (o: Record<`--${string}`, string | number>) => o as CSSProperties
