import { Instagram } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, photos, professional, textos } from '../config/site'
import { Fill, Photo, Rich } from './ui'

export function About() {
  const facts = [
    { k: 'Formação', v: professional.education },
    { k: 'Especializações', v: professional.specialties.join(', ') },
    { k: 'Experiência', v: professional.experience },
    { k: 'Registro', v: professional.cref },
    { k: 'Atende', v: professional.audience },
  ]

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden py-24 md:py-32">
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute -right-6 top-10 select-none text-[28vw] leading-none text-bone/[0.025] lg:text-[22vw]"
      >
        RC
      </span>
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="relative self-start lg:col-span-5">
          <div className="group relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden bg-ink-700">
            <Photo
              src={photos.about.src}
              alt={photos.about.alt}
              label="Renato treinando ou orientando um aluno"
              className="grayscale transition duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
            <p className="absolute bottom-4 left-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-bone/80">Renato Chagas · Renateam</p>
          </div>
          <div className="absolute -bottom-3 left-6 h-1.5 w-28 bg-volt" aria-hidden="true" />
        </div>

        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow flex items-center gap-3 text-volt">
            <span className="h-px w-8 bg-volt" aria-hidden="true" />
            Conheça o seu treinador
          </p>
          <h2 id="sobre-title" data-reveal className="display mt-5 text-[clamp(2.8rem,6.5vw,5.2rem)]">
            Renato <span className="text-volt">Chagas</span>
          </h2>

          <div data-reveal className="mt-8 space-y-5 text-[17px] leading-relaxed text-bone-muted">
            {[textos.sobre.apresentacao, ...textos.sobre.historia.split(/\n\s*\n/)].filter(Boolean).map((par, i) => (
              <p key={i}><Rich>{par}</Rich></p>
            ))}
          </div>

          <figure data-reveal className="mt-10 border-l-2 border-volt pl-6">
            <blockquote className="display text-[clamp(1.5rem,2.8vw,2.1rem)] normal-case leading-[1.05] [font-stretch:80%]">
              <Fill>{textos.sobre.filosofia}</Fill>
            </blockquote>
            <figcaption className="eyebrow mt-4 text-bone-dim">{professional.name}</figcaption>
          </figure>

          <dl data-reveal-group className="mt-12 grid border-t border-bone/10 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.k} className="border-b border-bone/10 py-4 sm:pr-6 sm:last:col-span-2">
                <dt className="eyebrow text-bone-dim">{f.k}</dt>
                <dd className="mt-1.5 text-[15.5px] font-medium text-bone"><Fill>{f.v}</Fill></dd>
              </div>
            ))}
          </dl>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 text-[15px] font-semibold"
          >
            <span className="grid h-11 w-11 place-items-center border border-bone/20 transition-colors group-hover:border-volt group-hover:bg-volt group-hover:text-ink">
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="transition-colors group-hover:text-volt">Acompanhe no Instagram {INSTAGRAM_HANDLE}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
