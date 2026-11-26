import { Check, Dumbbell, ListChecks, MessageCircle, Play, Repeat, TrendingUp, type LucideIcon } from 'lucide-react'
import { Fill, SectionHead, WhatsAppButton } from './ui'

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ListChecks, title: 'Treinos organizados', text: 'Cada dia de treino separado, com a ordem dos exercícios.' },
  { icon: Repeat, title: 'Séries e repetições', text: 'Volume, intervalo e intensidade indicados em cada exercício.' },
  { icon: Dumbbell, title: 'Registro de cargas', text: 'Você anota o que usou e acompanha a progressão.' },
  { icon: Play, title: 'Vídeos demonstrativos', text: 'Referência de execução para treinar com segurança.' },
  { icon: TrendingUp, title: 'Evolução acompanhada', text: 'Seus registros orientam as reavaliações e os ajustes.' },
  { icon: MessageCircle, title: 'Contato com o Renato', text: 'Um canal direto para dúvidas durante o acompanhamento.' },
]

const workout = [
  { name: 'Agachamento livre', sets: '4 × 8–10', load: '60 kg', done: true },
  { name: 'Leg press 45°', sets: '3 × 12', load: '180 kg', done: true },
  { name: 'Stiff com barra', sets: '3 × 10', load: '40 kg', done: false },
  { name: 'Cadeira extensora', sets: '3 × 15', load: '45 kg', done: false },
]

export function Tracking() {
  return (
    <section id="acompanhamento" aria-labelledby="acompanhamento-title" className="overflow-hidden border-t border-bone/10 bg-ink-800 py-24 md:py-32">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <PhoneMockup />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <SectionHead
            id="acompanhamento-title"
            eyebrow="Área do aluno"
            title={<>Seu treino organizado, do celular à academia</>}
            intro={<Fill>[Confirmar o canal usado: nome do aplicativo de treino, ou envio por WhatsApp e PDF. Ajustar os itens abaixo conforme o que o aluno realmente recebe.]</Fill>}
          />
          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {features.map((f, i) => (
              <li key={f.title} data-reveal style={{ ['--d' as string]: `${(i % 2) * 90}ms` }} className="flex gap-4">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-volt" strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <h3 className="text-[16.5px] font-bold">{f.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-bone-muted">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12" data-reveal>
            <WhatsAppButton message="Olá, Renato! Quero saber como funciona o acompanhamento da consultoria.">Quero ser acompanhado</WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  )
}

function PhoneMockup() {
  const bars = [38, 42, 45, 45, 50, 52, 55, 60]
  return (
    <figure data-reveal className="relative mx-auto w-full max-w-[330px]">
      <div className="relative">
      <div className="absolute -inset-x-3 bottom-10 top-16 bg-volt/90 sm:-inset-x-8" aria-hidden="true" />
      <div className="relative rounded-[44px] border border-bone/15 bg-[#050505] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)]">
        <div className="relative overflow-hidden rounded-[34px] bg-ink-700">
          <div className="absolute left-1/2 top-2.5 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-[#050505]" aria-hidden="true" />
          <div className="px-5 pb-6 pt-11">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone-dim">Semana 3 · Dia 1</p>
              <span className="bg-volt px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase text-ink">Hoje</span>
            </div>
            <p className="display mt-2 text-[26px]">Treino A · Inferiores</p>

            <ul className="mt-4 divide-y divide-bone/10 border-y border-bone/10">
              {workout.map((w) => (
                <li key={w.name} className="flex items-center gap-3 py-2.5">
                  <span className={`grid h-5 w-5 shrink-0 place-items-center border ${w.done ? 'border-volt bg-volt text-ink' : 'border-bone/30'}`}>
                    {w.done && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-semibold">{w.name}</span>
                    <span className="font-mono text-[10px] text-bone-dim">{w.sets} · carga {w.load}</span>
                  </span>
                  <span className="grid h-7 w-7 place-items-center bg-bone/10" aria-hidden="true">
                    <Play className="h-3 w-3 fill-bone text-bone" />
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 bg-ink p-3">
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-dim">Agachamento · carga</p>
                <p className="font-mono text-[11px] text-volt">+22 kg</p>
              </div>
              <div className="mt-3 flex h-14 items-end gap-1.5" aria-hidden="true">
                {bars.map((b, i) => (
                  <span key={i} className={`flex-1 ${i === bars.length - 1 ? 'bg-volt' : 'bg-bone/20'}`} style={{ height: `${(b / 60) * 100}%` }} />
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 bg-bone/[0.06] px-3 py-2.5">
              <MessageCircle className="h-3.5 w-3.5 text-volt" aria-hidden="true" />
              <p className="text-[11px] text-bone-muted">Renato: aumente 2,5 kg no agachamento.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <figcaption className="relative mt-6 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-bone-dim">
        Exemplo ilustrativo · substituir por telas reais
      </figcaption>
    </figure>
  )
}
