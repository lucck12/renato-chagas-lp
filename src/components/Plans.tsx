import { Check } from 'lucide-react'
import { brl, plans, recommendedPlanId, textos } from '../config/site'
import { Fill, SectionHead, WhatsAppButton } from './ui'

export function Plans() {
  return (
    <section id="planos" aria-labelledby="planos-title" className="py-16 md:py-28">
      <div className="wrap">
        <SectionHead
          id="planos-title"
          eyebrow="Planos e valores"
          title={<>Escolha o tempo do seu acompanhamento</>}
          intro="Todos os planos têm treino individualizado e acompanhamento 100%. Quanto maior o prazo, menor o valor por mês."
        />

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {plans.map((p, i) => {
            const featured = p.id === recommendedPlanId
            const perMonth = p.price / p.months
            return (
              <li
                key={p.id}
                data-reveal
                style={{ ['--d' as string]: `${i * 90}ms` }}
                className={`group relative flex flex-col border p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)] md:p-8 ${
                  featured ? 'border-volt bg-ink-700' : 'border-bone/[0.12] bg-ink-800 hover:border-volt/60'
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-7 bg-volt px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink">
                    Recomendado
                  </span>
                )}
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-[30px] md:text-[34px]">{p.name}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone-dim">
                    {p.months} {p.months > 1 ? 'meses' : 'mês'}
                  </p>
                </div>
                <p className="mt-1 text-[14px] text-bone-muted">{p.duration}</p>

                <div className="mt-5 border-t border-bone/10 pt-5 md:mt-8 md:pt-6">
                  <p className="flex items-start gap-1.5 leading-none">
                    <span className="mt-2 text-[16px] font-semibold text-bone-muted">R$</span>
                    <span className="display text-[52px] tabular-nums md:text-[64px] transition-colors duration-300 group-hover:text-volt">{p.price}</span>
                  </p>
                  <p className="mt-3 h-5 text-[13.5px] text-bone-muted">
                    {p.months > 1 ? (
                      <>
                        equivale a <strong className="font-semibold text-volt">{brl(perMonth)}/mês</strong>
                      </>
                    ) : (
                      'pagamento mensal'
                    )}
                  </p>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 md:mt-7 md:space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-volt" strokeWidth={2.5} aria-hidden="true" />
                      <span><Fill>{f}</Fill></span>
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  variant={featured ? 'primary' : 'ghost'}
                  className="mt-6 w-full md:mt-9"
                  message={`Olá, Renato! Quero contratar o Plano ${p.name} (${brl(p.price)}).`}
                >
                  Quero o plano {p.name.toLowerCase()}
                </WhatsAppButton>
              </li>
            )
          })}
        </ul>

        <p data-reveal className="mt-8 text-[13.5px] text-bone-dim">
          Facilidade de pagamento: <Fill>{textos.pagamento}</Fill>
        </p>
      </div>
    </section>
  )
}
