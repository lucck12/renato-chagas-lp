import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { brl, plans, textos, whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui'

const goals = ['Emagrecimento', 'Hipertrofia', 'Estética', 'Outro']

export function FinalCta() {
  const [name, setName] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const toggleGoal = (g: string) =>
    setSelected((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g]))
  const chosen = goals.filter((g) => selected.includes(g)).map((g) => g.toLowerCase())
  const goalText = chosen.length > 1 ? `${chosen.slice(0, -1).join(', ')} e ${chosen[chosen.length - 1]}` : chosen[0]
  const [plan, setPlan] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const message = [
    `Olá, Renato! Meu nome é ${name.trim() || '...'}.`,
    chosen.length === 1 && `Meu objetivo é ${goalText}.`,
    chosen.length > 1 && `Meus objetivos são ${goalText}.`,
    plan && `Tenho interesse no plano ${plan.toLowerCase()}.`,
    note.trim() && note.trim(),
    'Quero começar a consultoria.',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section id="contato" aria-labelledby="cta-title" className="relative overflow-hidden bg-volt text-ink">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-ink" aria-hidden="true" />
            Comece hoje
          </p>
          <h2 id="cta-title" data-reveal className="display mt-5 text-[clamp(2.8rem,6.4vw,5.6rem)]">
            {textos.ctaFinal.titulo}
          </h2>
          <p data-reveal className="mt-6 max-w-lg text-[18px] leading-relaxed text-ink/75">
            {textos.ctaFinal.texto}
          </p>

          <form
            data-reveal
            noValidate
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 grid max-w-xl gap-5 bg-ink p-6 text-bone md:p-8"
            aria-label="Enviar mensagem pelo WhatsApp"
          >
            <div>
              <label htmlFor="cta-name" className="eyebrow text-bone-dim">Seu nome</label>
              <input
                id="cta-name"
                name="name"
                autoComplete="given-name"
                value={name}
                onChange={(e) => { setName(e.target.value); setError('') }}
                aria-invalid={!!error}
                aria-describedby={error ? 'cta-error' : undefined}
                placeholder="Como você quer ser chamado"
                className="mt-2 w-full border-b border-bone/25 bg-transparent py-2.5 text-[16px] outline-none transition-colors placeholder:text-bone-dim focus:border-volt"
              />
              {error && <p id="cta-error" role="alert" className="mt-2 text-[13px] text-volt">{error}</p>}
            </div>

            <fieldset>
              <legend className="eyebrow text-bone-dim">Seus objetivos <span className="normal-case tracking-normal">(marque quantos quiser)</span></legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {goals.map((g) => (
                  <label key={g} className="cursor-pointer">
                    <input type="checkbox" name="goal" value={g} checked={selected.includes(g)} onChange={() => toggleGoal(g)} className="peer sr-only" />
                    <span className="inline-block border border-bone/25 px-3.5 py-2 text-[14px] transition-colors hover:border-volt peer-checked:border-volt peer-checked:bg-volt peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-volt">
                      {g}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="cta-plan" className="eyebrow text-bone-dim">Plano (opcional)</label>
                <select
                  id="cta-plan"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="mt-2 w-full border-b border-bone/25 bg-ink py-2.5 text-[16px] outline-none focus:border-volt"
                >
                  <option value="">Ainda não sei</option>
                  {plans.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="cta-note" className="eyebrow text-bone-dim">Mensagem (opcional)</label>
                <input
                  id="cta-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Rotina, dúvidas..."
                  className="mt-2 w-full border-b border-bone/25 bg-transparent py-2.5 text-[16px] outline-none placeholder:text-bone-dim focus:border-volt"
                />
              </div>
            </div>

            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!name.trim()) {
                  e.preventDefault()
                  setError('Escreva seu nome para o Renato saber com quem está falando.')
                  document.getElementById('cta-name')?.focus()
                }
              }}
              className="btn-primary group mt-2 w-full"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar pelo WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <p className="text-[12px] leading-relaxed text-bone-dim">
              Ao tocar no botão, o WhatsApp abre com a sua mensagem pronta. Nenhum dado fica salvo neste site.
            </p>
          </form>
        </div>

        <aside data-reveal aria-label="Resumo dos planos" className="relative lg:col-span-5">
          <div className="border-2 border-ink p-7 md:p-9">
            <p className="eyebrow">Planos a partir de</p>
            <p className="mt-3 flex items-start gap-1.5 leading-none">
              <span className="mt-2 text-[18px] font-semibold">R$</span>
              <span className="display text-[88px] tabular-nums">{Math.round(Math.min(...plans.map((p) => p.price / p.months)))}</span>
              <span className="mt-auto pb-3 text-[16px] font-semibold">/mês</span>
            </p>
            <ul className="mt-7 divide-y divide-ink/20 border-y border-ink/20">
              {plans.map((p) => (
                <li key={p.id}>
                  <a href="#planos" className="group flex items-center justify-between py-3.5 text-[15px] font-semibold">
                    <span className="transition-transform duration-200 group-hover:translate-x-1">Plano {p.name.toLowerCase()}</span>
                    <span className="tabular-nums">{brl(p.price)}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[14px] leading-relaxed text-ink/75">Todos com treino individualizado e acompanhamento 100%.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
