import { useEffect } from 'react'

/** Anima a entrada dos elementos com [data-reveal]. Eles ficam visíveis mesmo sem JS. */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px 6% 0px', threshold: 0 },
    )
    els.forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.9) el.classList.add('is-in')
      else io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}
