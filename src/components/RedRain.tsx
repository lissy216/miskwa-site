'use client'

import { useEffect, useRef } from 'react'
import { startRain } from '@/lib/startRain'

// Red rain for the story pages. Red teardrops fall behind the words, mostly in
// the margins on either side of the text. Each one lands at the foot of the
// screen and leaves a mark on the ground. A fresh mark is red; as it ages it
// warms toward gold, so over a visit the ground changes because of the rain.
//
// It sits behind the text, takes no clicks, pauses when the tab is hidden, and
// shows only the still ground (no falling drops) for anyone who has asked their
// device to reduce motion.

export default function RedRain({ paused = false }: { paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return startRain(ref.current, still)
  }, [paused])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />
}
