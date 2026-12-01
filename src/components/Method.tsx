import { Check } from 'lucide-react'
import { steps } from '../config/site'
import { SectionHead } from './ui'

const destaques = ['Treino individualizado', 'Acompanhamento 100%', 'Reavaliação e ajustes', 'Planos trimestrais e semestrais']

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title" className="py-16 md:py-28">
      <div className="wrap">
        <SectionHead
          id="metodo-title"
          eyebrow="Como funciona"
          title={<>Quatro etapas,<br />um processo contínuo</>}
          intro="A consultoria não termina na entrega do treino. O ciclo se repete enquanto você evolui."
        />

        <ol className="relative mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[60px] hidden h-px bg-bone/15 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ ['--d' as string]: `${i * 110}ms` }} className="group relative flex gap-4 lg:block">
              <span
                className="display block w-12 shrink-0 text-[44px] leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_#F5C518] group-hover:text-volt lg:w-auto lg:text-[56px]"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="lg:mt-8">
                <h3 className="text-[19px] font-bold leading-tight lg:text-[21px]">
                  <span className="sr-only">Etapa {i + 1}: </span>{s.title}
                </h3>
                <p className="mt-1.5 max-w-[34ch] text-[15px] leading-relaxed text-bone-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <ul data-reveal className="mt-10 flex flex-wrap gap-2 border-t border-bone/10 pt-8 md:mt-14">
          {destaques.map((d) => (
            <li key={d} className="flex items-center gap-2 border border-bone/15 px-3 py-2 text-[13.5px] font-medium">
              <Check className="h-4 w-4 text-volt" strokeWidth={2.5} aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
