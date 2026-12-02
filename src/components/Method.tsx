import { Check } from 'lucide-react'
import { steps } from '../config/site'

const destaques = ['Treino individualizado', 'Acompanhamento 100%', 'Reavaliação e ajustes', 'Planos trimestrais e semestrais']

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-title" className="py-12 md:py-24">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-volt">
            <span className="h-px w-8 bg-volt" aria-hidden="true" />
            Como funciona
          </p>
          <h2 id="metodo-title" className="display mt-3 text-[clamp(1.9rem,5vw,3.6rem)]">
            Um processo em <span className="text-volt">4 etapas</span>
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-bone-muted md:mt-4 md:text-[16px]">
            O ciclo se repete enquanto você evolui.
          </p>
        </div>

        <ol className="mt-6 grid grid-cols-2 gap-2.5 md:mt-10 md:gap-4 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ['--d' as string]: `${i * 90}ms` }}
              className="group border border-bone/[0.12] bg-ink-800 p-3.5 transition-colors duration-300 hover:border-volt/60 md:p-6"
            >
              <span
                className="display block text-[30px] leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.2px_#F5C518] group-hover:text-volt md:text-[44px]"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2.5 text-[14.5px] font-bold leading-tight md:mt-4 md:text-[19px]">
                <span className="sr-only">Etapa {i + 1}: </span>{s.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-snug text-bone-muted md:mt-2 md:text-[14.5px] md:leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>

        <ul data-reveal className="mt-5 flex flex-wrap gap-x-4 gap-y-2 md:mt-8">
          {destaques.map((d) => (
            <li key={d} className="flex items-center gap-1.5 text-[12.5px] font-medium text-bone-muted md:text-[13.5px]">
              <Check className="h-3.5 w-3.5 text-volt" strokeWidth={2.5} aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
