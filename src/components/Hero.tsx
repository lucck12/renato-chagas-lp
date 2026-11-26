import { ArrowDown } from 'lucide-react'
import { photos, professional, textos } from '../config/site'
import { Fill, Rich, WhatsAppButton } from './ui'

/** Linha do título que sobe de dentro de uma máscara na abertura da página. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <span className="hero-line block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  )
}

/** Linhas finas douradas, elemento gráfico discreto do topo. */
function GoldLines({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <path d="M0 150 L70 95 L130 120 L200 40" stroke="#F5C518" strokeOpacity=".55" strokeWidth=".8" />
      <path d="M0 185 L55 140 L120 165" stroke="#F5C518" strokeOpacity=".35" strokeWidth=".8" />
      <path d="M70 95 L58 200" stroke="#F5C518" strokeOpacity=".25" strokeWidth=".8" />
    </svg>
  )
}

export function Hero() {
  const authority = [
    { k: 'Formação', v: professional.education },
    { k: 'Foco', v: professional.specialties.join(' · ') },
    { k: 'Experiência', v: professional.experience },
  ]

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-[0.05] lg:block"
        style={{ backgroundImage: 'linear-gradient(to right, #F2F0EA 1px, transparent 1px)', backgroundSize: 'calc(100% / 6) 100%' }}
      />

      <div className="wrap relative grid items-center lg:grid-cols-12 lg:gap-10">
        {/* ── Foto ─────────────────────────────────────────── */}
        <div className="relative -mx-5 h-[min(122vw,520px)] overflow-hidden md:-mx-10 lg:order-2 lg:col-span-5 lg:mx-0 lg:h-[640px] lg:overflow-visible">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute left-1/2 top-[18%] h-[560px] w-[560px] -translate-x-1/2"
            style={{ background: 'radial-gradient(closest-side, rgba(245,197,24,.22), rgba(245,197,24,0))' }}
          />

          {/* palavra gigante atrás da foto */}
          <p
            aria-hidden="true"
            className="hero-word display pointer-events-none absolute right-[-4%] top-[3%] select-none text-right text-[min(33vw,230px)] leading-[0.82] text-volt lg:right-[-12%] lg:top-[4%] lg:text-[150px] lg:text-transparent lg:[-webkit-text-stroke:1.5px_rgba(245,197,24,.55)]"
          >
            Rena
            <br />
            team
          </p>

          <GoldLines className="absolute bottom-[18%] left-0 w-[46%] lg:bottom-[10%] lg:left-[-8%] lg:w-[40%]" />

          {/* selo à esquerda (celular) */}
          <p className="hero-fade absolute left-5 top-[22%] z-10 max-w-[8rem] [text-shadow:0_1px_12px_#0B0B0A] text-[13px] font-medium leading-snug text-bone md:left-10 lg:hidden" style={{ animationDelay: '700ms' }}>
            Bacharel em <strong className="font-bold text-volt">Educação Física</strong>
          </p>

          <img
            src={photos.hero.src}
            alt={photos.hero.alt}
            width={1100}
            height={1121}
            fetchPriority="high"
            decoding="async"
            className="hero-photo absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto max-w-none object-contain object-bottom lg:h-[86%]"
          />

          {/* degradê para o texto + título de marca (celular) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-ink via-ink/80 to-transparent lg:h-[22%]" aria-hidden="true" />
          <div className="hero-fade absolute inset-x-0 bottom-3 text-center lg:hidden" style={{ animationDelay: '450ms' }}>
            <p className="text-[15px] font-light uppercase tracking-[0.42em] text-bone">Consultoria</p>
            <p className="display -mt-1 text-[clamp(3.4rem,17vw,5rem)] italic text-volt [font-stretch:80%]">Online</p>
          </div>

          {/* etiqueta (computador) */}
          <div className="absolute bottom-[9%] left-[-4%] hidden bg-ink/90 px-4 py-3 backdrop-blur-sm lg:block">
            <p className="display text-[19px]">Renato Chagas</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-bone-dim">
              Personal Trainer · <Fill>{professional.cref}</Fill>
            </p>
          </div>
        </div>

        {/* ── Texto ────────────────────────────────────────── */}
        <div className="pb-14 pt-6 text-center md:pb-20 lg:order-1 lg:col-span-7 lg:pb-16 lg:pt-10 lg:text-left">
          <p className="hero-fade eyebrow flex items-center justify-center gap-3 text-bone lg:justify-start lg:text-volt">
            <span className="hidden h-2 w-2 bg-volt lg:inline-block" aria-hidden="true" />
            <span className="lg:hidden">Renato Chagas · Personal Trainer</span>
            <span className="hidden lg:inline">{textos.hero.selo}</span>
          </p>

          <h1 id="hero-title" className="display mt-4 text-[clamp(2.7rem,12vw,7.2rem)] lg:mt-5 lg:text-[clamp(2.9rem,9vw,7.2rem)]">
            <Line delay={80}>{textos.hero.tituloLinha1}</Line>
            <Line delay={170}>{textos.hero.tituloLinha2}</Line>
            <Line delay={260}>
              <span className="relative inline-block text-ink">
                <span className="hero-mark absolute inset-x-[-0.08em] bottom-[0.04em] top-[-0.1em] bg-volt" aria-hidden="true" />
                <span className="relative">{textos.hero.tituloDestaque}</span>
              </span>
            </Line>
            <Line delay={350}>{textos.hero.tituloLinha4}</Line>
          </h1>

          <p className="hero-fade mx-auto mt-6 max-w-[34rem] text-[16.5px] leading-relaxed text-bone-muted md:text-[18px] lg:mx-0" style={{ animationDelay: '520ms' }}>
            <Rich>{textos.hero.subtitulo}</Rich>
          </p>

          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start" style={{ animationDelay: '620ms' }}>
            <WhatsAppButton message="Olá, Renato! Vim pelo site e quero começar a consultoria." className="min-h-[54px] uppercase tracking-[0.04em]">
              {textos.hero.botao}
            </WhatsAppButton>
            <a href="#metodo" className="btn-ghost group">
              Conhecer o método
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>

          <dl
            className="hero-fade mt-10 grid gap-y-5 border-t border-bone/10 pt-6 text-left sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-bone/10"
            style={{ animationDelay: '720ms' }}
          >
            {authority.map((a, i) => (
              <div key={a.k} className={`flex min-w-0 items-baseline justify-between gap-4 sm:block ${i > 0 ? 'sm:pl-5' : ''} sm:pr-5`}>
                <dt className="eyebrow shrink-0 text-bone-dim">{a.k}</dt>
                <dd className="text-right text-[14px] font-medium leading-snug text-bone sm:mt-2 sm:text-left">
                  <Fill>{a.v}</Fill>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Ticker />
    </section>
  )
}

function Ticker() {
  const items = ['Emagrecimento', 'Hipertrofia', 'Estética', 'Acompanhamento 100%', 'Planos trimestrais e semestrais', 'Treino individualizado']
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[22px] md:text-[26px]">{t}</span>
          <span className="h-2 w-2 rotate-45 bg-ink" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="overflow-hidden bg-volt py-3.5 text-ink">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
