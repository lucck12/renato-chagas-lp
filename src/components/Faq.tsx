import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { faq } from '../config/site'
import { Fill, SectionHead, WhatsAppButton } from './ui'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-bone/10 bg-ink-800 py-16 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHead id="faq-title" eyebrow="Perguntas frequentes" title={<>Dúvidas comuns</>} intro="Não encontrou a sua? Pergunte direto ao Renato." />
            <div className="mt-8" data-reveal>
              <WhatsAppButton variant="ghost" message="Olá, Renato! Tenho uma dúvida sobre a consultoria.">Enviar minha dúvida</WhatsAppButton>
            </div>
          </div>
        </div>

        <div className="border-t border-bone/10 lg:col-span-8">
          {faq.map((item, i) => {
            const isOpen = open === i
            const btn = `${base}-q${i}`
            const panel = `${base}-a${i}`
            return (
              <div key={item.q} className="border-b border-bone/10">
                <h3>
                  <button
                    id={btn}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-bone-dim">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`flex-1 text-[17px] font-semibold transition-colors md:text-[19px] ${isOpen ? 'text-volt' : 'group-hover:text-volt'}`}>
                      {item.q}
                    </span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center border transition-colors duration-300 ${isOpen ? 'border-volt bg-volt text-ink' : 'border-bone/20 group-hover:border-volt'}`}>
                      <Plus className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panel}
                  role="region"
                  aria-labelledby={btn}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden" aria-hidden={!isOpen}>
                    <p className="max-w-[62ch] pb-7 pl-[calc(11px*1.6+20px)] pr-12 text-[15.5px] leading-relaxed text-bone-muted">
                      <Fill>{item.a}</Fill>
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
