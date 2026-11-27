import { useState, useEffect } from 'react'

function Preloader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 40)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 grid place-items-center" role="status">
      <div className="grid w-64 justify-items-center gap-4">
        <chrome-star points="4" className="w-14 animate-spin [animation-duration:3s]" />
        <p className="chrome-text display text-[22px]">
          <span>Initializing</span>
        </p>
        <span className="track h-1 w-full">
          <i style={{ width: `${progress}%` }} />
        </span>
        <p className="text-mist">{progress}% complete</p>
      </div>
    </div>
  )
}

export default Preloader
