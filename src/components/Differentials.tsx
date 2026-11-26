import { CalendarRange, Eye, MessageCircle, RefreshCcw, Smartphone, Tag, Target, Video, Wallet, type LucideIcon } from 'lucide-react'
import { differentials } from '../config/site'
import { Fill, SectionHead, WhatsAppButton } from './ui'

const icons: Record<string, LucideIcon> = {
  target: Target,
  eye: Eye,
  refresh: RefreshCcw,
  calendar: CalendarRange,
  wallet: Wallet,
  tag: Tag,
  video: Video,
  message: MessageCircle,
  smartphone: Smartphone,
}

export function Differentials() {
  const items = differentials.filter((d) => d.confirmed)
  return (
    <section aria-labelledby="diferenciais-title" className="border-t border-bone/10 bg-ink-800 py-24 md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              id="diferenciais-title"
              eyebrow="Diferenciais"
              title={<>O que está incluído na consultoria</>}
              intro="Acompanhamento de perto, planos que cabem no seu objetivo e um treino que se ajusta à sua evolução."
            />
            <div className="mt-9" data-reveal>
              <WhatsAppButton message="Olá, Renato! Quero entender melhor o que está incluído na consultoria.">Tirar dúvidas no WhatsApp</WhatsAppButton>
            </div>
          </div>
        </div>

        <ul className="grid sm:grid-cols-2 lg:col-span-7">
          {items.map((d, i) => {
            const Icon = icons[d.icon] ?? Target
            return (
              <li
                key={d.title}
                data-reveal
                style={{ ['--d' as string]: `${(i % 2) * 90}ms` }}
                className="group border-t border-bone/10 py-8 transition-colors duration-300 hover:bg-bone/[0.03] sm:pr-8 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-8"
              >
                <Icon className="h-6 w-6 text-volt transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-[19px] font-bold">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-bone-muted"><Fill>{d.text}</Fill></p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
