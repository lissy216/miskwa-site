// The light over the land follows the reader: night at the top of the opening,
// dawn by the last line. Sets --dawn (0 to 1) on the scene. For reduced motion
// the land stays as it is, at night.
export function startLand(scene: HTMLElement): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  let raf = 0
  const set = () => {
    raf = 0
    const box = scene.getBoundingClientRect()
    const run = box.height - window.innerHeight
    const t = run > 0 ? (-box.top / run - 0.3) / 0.65 : 0
    scene.style.setProperty('--dawn', Math.min(Math.max(t, 0), 1).toFixed(3))
  }
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(set)
  }
  set()
  window.addEventListener('scroll', ask, { passive: true })
  window.addEventListener('resize', ask)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('scroll', ask)
    window.removeEventListener('resize', ask)
  }
}
