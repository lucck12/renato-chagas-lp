import { steps } from '../config/site'
import { SectionHead, WhatsAppButton } from './ui'

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title" className="py-24 md:py-32">
      <div className="wrap">
        <SectionHead
          id="metodo-title"
          eyebrow="Como funciona"
          title={<>Quatro etapas,<br />um processo contínuo</>}
          intro="A consultoria não termina na entrega do treino. Cada etapa alimenta a próxima, e o ciclo se repete enquanto você evolui."
        />

        <ol className="relative mt-16 grid gap-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[93px] hidden h-px bg-bone/15 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ ['--d' as string]: `${i * 110}ms` }} className="group relative">
              <div className="flex items-center gap-4 lg:block">
                <span
                  className="display block text-[68px] leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_#F5C518] group-hover:text-volt"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative hidden h-3 w-3 bg-volt transition-transform duration-300 group-hover:scale-150 lg:mt-5 lg:block" aria-hidden="true" />
              </div>
              <p className="eyebrow mt-4 text-bone-dim lg:mt-6">Etapa {i + 1}</p>
              <h3 className="mt-2 text-[22px] font-bold leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-[30ch] text-[15.5px] leading-relaxed text-bone-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-20 flex flex-col items-start justify-between gap-6 border-y border-bone/10 py-8 md:flex-row md:items-center">
          <p className="display text-[clamp(1.7rem,3.4vw,2.6rem)]">
            A primeira etapa começa <span className="text-volt">com uma conversa.</span>
          </p>
          <WhatsAppButton message="Olá, Renato! Quero fazer minha avaliação inicial para a consultoria.">Fazer minha avaliação</WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
