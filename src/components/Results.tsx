import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { EXAMPLE_CONTENT, type Transformation } from '../config/site'
import { useResults } from '../lib/ResultsContext'
import { Silhouette } from './Silhouette'
import { Fill, Photo, SectionHead } from './ui'

export function Results() {
  const { items: transformations } = useResults()
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState<number | null>(null)
  const total = transformations.length
  const closeZoom = useCallback(() => setZoom(null), [])
  const navZoom = useCallback((d: number) => setZoom((z) => ((z ?? 0) + d + total) % total), [total])

  const goTo = useCallback((i: number) => {
    const el = track.current
    if (!el) return
    const n = (i + total) % total
    const slide = el.children[n] as HTMLElement | undefined
    if (slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }, [total])

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const slides = Array.from(el.children) as HTMLElement[]
      let best = 0
      let min = Infinity
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - el.offsetLeft - el.scrollLeft)
        if (d < min) { min = d; best = i }
      })
      setIndex(best)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="resultados" aria-labelledby="resultados-title" className="bg-ink-800 py-16 md:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead
            id="resultados-title"
            eyebrow="Resultados reais"
            title={<>Antes e depois<br />de quem fez o processo</>}
            intro={EXAMPLE_CONTENT ? 'Transformações de alunos da consultoria. Os exemplos abaixo são ilustrativos.' : 'Transformações de alunos da consultoria, publicadas com autorização.'}
          />
          <div className="flex items-center gap-5" data-reveal>
            <p className="font-mono text-[13px] tabular-nums text-bone-muted" aria-live="polite">
              <span className="text-bone">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
            </p>
            <div className="flex">
              <button type="button" onClick={() => goTo(index - 1)} aria-label="Resultado anterior" className="grid h-12 w-12 place-items-center border border-bone/20 transition-colors hover:border-volt hover:bg-volt hover:text-ink">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => goTo(index + 1)} aria-label="Próximo resultado" className="-ml-px grid h-12 w-12 place-items-center border border-bone/20 transition-colors hover:border-volt hover:bg-volt hover:text-ink">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={track}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Galeria de antes e depois"
        className="mt-8 md:mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: 'max(20px, calc((100vw - 1240px) / 2 + 40px))', scrollPaddingInline: 'max(20px, calc((100vw - 1240px) / 2 + 40px))' }}
      >
        {transformations.map((t, i) => (
          <article
            key={i}
            aria-label={`Resultado ${i + 1} de ${total}`}
            className="w-[84vw] shrink-0 snap-start sm:w-[480px]"
          >
            <button
              type="button"
              onClick={() => setZoom(i)}
              className="group relative grid w-full grid-cols-2 gap-1 text-left"
              aria-label={`Ampliar fotos do resultado ${i + 1}`}
            >
              <Pair t={t} />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center bg-ink/80 text-bone opacity-80 transition group-hover:bg-volt group-hover:text-ink group-hover:opacity-100" aria-hidden="true">
                <Expand className="h-4 w-4" />
              </span>
            </button>
            <div className="mt-4 space-y-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[17px] font-semibold">{t.student}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-volt">{t.duration}</p>
              </div>
              <p className="text-[14.5px] text-bone-muted"><Fill>{t.goal}</Fill></p>
            </div>
          </article>
        ))}
      </div>

      <div className="wrap">
        <p className="mt-8 max-w-xl text-[12.5px] leading-relaxed text-bone-dim">
          Os resultados variam de pessoa para pessoa e dependem de fatores como rotina, alimentação, sono, genética e constância.
          {EXAMPLE_CONTENT ? ' Ilustrações e dados de exemplo, a substituir por resultados reais autorizados.' : ' Imagens divulgadas com autorização dos alunos.'}
        </p>
      </div>

      {zoom !== null && (
        <Lightbox index={zoom} onClose={closeZoom} onNav={navZoom} />
      )}
    </section>
  )
}

function Pair({ t, big = false }: { t: Transformation; big?: boolean }) {
  return (
    <>
      {(['before', 'after'] as const).map((k) => (
        <figure key={k} className={`relative overflow-hidden ${k === 'after' ? 'bg-ink-700' : 'bg-ink-600/60'} ${big ? 'aspect-[3/4] max-h-[70vh]' : 'aspect-[3/4]'}`}>
          {t[k] ? (
            <Photo
              src={t[k]}
              alt={`${k === 'before' ? 'Antes' : 'Depois'}: ${t.student}`}
              label={k === 'before' ? 'antes do aluno' : 'depois do aluno'}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="hatch h-full w-full px-3 pt-10 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <Silhouette body={t.illus[k]} after={k === 'after'} />
            </div>
          )}
          <figcaption className={`absolute left-0 top-0 px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] ${k === 'after' ? 'bg-volt text-ink' : 'bg-ink text-bone'}`}>
            {k === 'before' ? 'Antes' : 'Depois'}
          </figcaption>
          {k === 'after' && t.metric && (
            <span className={`absolute bottom-2 right-2 max-w-[calc(100%-1rem)] bg-ink/85 px-2 py-1 font-mono font-medium uppercase leading-tight tracking-[0.08em] text-volt backdrop-blur-sm ${big ? 'text-[12px] sm:text-[13px]' : 'text-[10px] sm:text-[11px]'}`}>{t.metric}</span>
          )}
        </figure>
      ))}
    </>
  )
}

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (d: number) => void }) {
  const { items: transformations } = useResults()
  const closeRef = useRef<HTMLButtonElement>(null)
  const t = transformations[index]

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose, onNav])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Resultado ampliado: ${t.student}`}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="wrap flex items-center justify-between py-4" style={{ marginTop: 'env(safe-area-inset-top, 0px)' }}>
        <p className="font-mono text-[12px] tabular-nums text-bone-muted">
          {String(index + 1).padStart(2, '0')} / {String(transformations.length).padStart(2, '0')}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar" className="grid h-11 w-11 place-items-center transition-colors hover:text-volt">
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="wrap flex min-h-0 flex-1 items-center gap-3" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" onClick={() => onNav(-1)} aria-label="Resultado anterior" className="hidden h-12 w-12 shrink-0 place-items-center border border-bone/20 hover:border-volt hover:text-volt sm:grid">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="mx-auto grid w-full max-w-[860px] grid-cols-2 gap-1">
          <Pair t={t} big />
        </div>
        <button type="button" onClick={() => onNav(1)} aria-label="Próximo resultado" className="hidden h-12 w-12 shrink-0 place-items-center border border-bone/20 hover:border-volt hover:text-volt sm:grid">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="wrap flex items-center justify-between gap-4 py-5">
        <div className="min-w-0">
          <p className="font-semibold"><Fill>{t.student}</Fill> · <span className="text-volt"><Fill>{t.duration}</Fill></span></p>
          <p className="mt-1 text-[14px] text-bone-muted"><Fill>{t.goal}</Fill></p>
        </div>
        <div className="flex sm:hidden">
          <button type="button" onClick={() => onNav(-1)} aria-label="Resultado anterior" className="grid h-11 w-11 place-items-center border border-bone/20"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => onNav(1)} aria-label="Próximo resultado" className="-ml-px grid h-11 w-11 place-items-center border border-bone/20"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
    </div>
  )
}
