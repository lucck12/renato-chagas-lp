import { useEffect, useRef, useState } from 'react'
import { Instagram, Quote } from 'lucide-react'
import { EXAMPLE_CONTENT, INSTAGRAM_URL, testimonials } from '../config/site'
import { SectionHead } from './ui'

const initials = (name: string) =>
  name
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)

  // indicador de posição do carrossel (celular)
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const first = el.children[0] as HTMLElement | undefined
      if (!first) return
      const step = first.offsetWidth + 16
      setActive(Math.round(el.scrollLeft / step))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (i: number) => {
    const el = track.current
    const item = el?.children[i] as HTMLElement | undefined
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="depoimentos-title" className="overflow-hidden bg-bone py-16 text-ink md:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead
            id="depoimentos-title"
            tone="light"
            eyebrow="Depoimentos"
            title={<>A palavra de quem treina</>}
            intro="Relatos de alunos sobre o acompanhamento, a rotina de treino e a evolução."
          />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
            className="group inline-flex items-center gap-2.5 self-start border-b-2 border-ink pb-1 text-[15px] font-semibold transition-colors hover:bg-volt md:self-auto"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Ver mais no Instagram
          </a>
        </div>
      </div>

      <ul
        ref={track}
        data-reveal-group
        aria-label="Depoimentos de alunos"
        className="mt-8 md:mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scroll-padding-inline:20px] [scrollbar-width:none] md:mx-auto md:grid md:max-w-site md:grid-cols-2 md:gap-0 md:overflow-visible md:px-10 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t, i) => (
          <li
            key={i}
            className="group flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col justify-between gap-8 bg-white/70 p-6 transition-colors duration-300 md:w-auto md:max-w-none md:border-t md:border-ink/15 md:bg-transparent md:p-8 md:hover:bg-white/60"
          >
            <blockquote>
              <Quote className="h-6 w-6 fill-volt-deep text-volt-deep transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
              <p className="mt-5 text-[16.5px] leading-relaxed">{t.quote}</p>
            </blockquote>
            <footer className="flex items-center gap-3">
              {t.photo ? (
                <img src={t.photo} alt={`Foto de ${t.name}`} loading="lazy" className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-mono text-[13px] font-medium text-volt" aria-hidden="true">
                  {initials(t.name)}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-[15px] font-semibold">{t.name}</p>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink/60">{t.detail}</p>
              </div>
            </footer>
          </li>
        ))}
      </ul>

      <div className="wrap">
        <div className="mt-6 flex justify-center gap-2 md:hidden" role="tablist" aria-label="Escolher depoimento">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Depoimento ${i + 1}`}
              onClick={() => goTo(i)}
              className="grid h-6 w-6 place-items-center"
            >
              <span className={`block h-1.5 transition-all duration-300 ${active === i ? 'w-6 bg-ink' : 'w-1.5 bg-ink/25'}`} />
            </button>
          ))}
        </div>
        {EXAMPLE_CONTENT && (
          <p className="mt-6 text-center text-[12px] text-ink/50 md:text-left">Depoimentos de exemplo, a substituir pelos relatos reais dos alunos.</p>
        )}
      </div>
    </section>
  )
}
