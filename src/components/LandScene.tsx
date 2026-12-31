'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import RedRain from '@/components/RedRain'
import { startLand } from '@/lib/startLand'

// The land behind the opening of the home page. One picture stays with the
// reader while the lines pass over it, and its light moves from night to dawn.
// The paintings are a stand-in until there is a photograph of the real place.

function Land({ light }: { light: 'night' | 'dawn' }) {
  return (
    <picture>
      <source media="(max-aspect-ratio: 1/1)" srcSet={`/images/land/tall-${light}.webp`} />
      <img
        src={`/images/land/wide-${light}.webp`}
        alt=""
        className={`land-${light}`}
        fetchPriority={light === 'night' ? 'high' : 'low'}
      />
    </picture>
  )
}

export default function LandScene({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => (scene.current ? startLand(scene.current) : undefined), [])

  return (
    <div ref={scene} className="land-scene">
      <div className="land" aria-hidden>
        <Land light="night" />
        <Land light="dawn" />
      </div>
      <RedRain paused={paused} />
      <div className="land-words">{children}</div>
      <button type="button" className="rain-toggle font-body" onClick={() => setPaused(!paused)}>
        {paused ? 'Let the rain fall' : 'Still the rain'}
      </button>
    </div>
  )
}
