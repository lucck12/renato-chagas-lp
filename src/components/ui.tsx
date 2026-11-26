import type { ReactNode } from 'react'
import { ArrowUpRight, Camera } from 'lucide-react'
import { whatsappLink } from '../config/site'

/** Ícone oficial simplificado do WhatsApp (Lucide não tem marcas). */
export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.48-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.56.94.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.42-9.44 9.42m8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.79.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.28l5.67-1.49a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

export function WhatsAppButton({
  message,
  children,
  variant = 'primary',
  className = '',
}: {
  message: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'dark'
  className?: string
}) {
  const cls = variant === 'primary' ? 'btn-primary' : variant === 'dark' ? 'btn-dark' : 'btn-ghost'
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} group ${className}`}
    >
      <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

/** Imagem real quando houver `src`; caso contrário, espaço provisório claramente identificado. */
export function Photo({
  src,
  alt,
  label,
  className = '',
  eager = false,
}: {
  src: string
  alt: string
  label: string
  className?: string
  eager?: boolean
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div role="img" aria-label={`Espaço reservado: ${label}`} className={`hatch relative flex h-full w-full items-end ${className}`}>
      <div className="m-3 flex max-w-[90%] items-start gap-2 border border-volt/40 bg-ink/85 px-3 py-2 backdrop-blur-sm">
        <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-volt" aria-hidden="true" />
        <span className="font-mono text-[10.5px] uppercase leading-snug tracking-[0.12em] text-volt">
          Foto provisória · {label}
        </span>
      </div>
    </div>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  id,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}) {
  const muted = tone === 'dark' ? 'text-bone-muted' : 'text-ink/70'
  const eb = tone === 'dark' ? 'text-volt' : 'text-ink'
  return (
    <div data-reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${eb} flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className={`h-px w-8 ${tone === 'dark' ? 'bg-volt' : 'bg-ink'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="display mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)]">
        {title}
      </h2>
      {intro && <p className={`mt-5 text-[17px] leading-relaxed ${muted}`}>{intro}</p>}
    </div>
  )
}

/** Marca texto provisório [entre colchetes] com destaque visual para facilitar a revisão. */
export function Fill({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[') ? (
          <mark key={i} className="bg-volt/15 px-1 text-inherit decoration-volt/60 [box-decoration-break:clone]" title="Conteúdo provisório">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

/** Texto editável no painel: **negrito** e [campos provisórios] destacados. */
export function Rich({ children, strongClass = 'font-semibold text-bone' }: { children: string; strongClass?: string }) {
  const parts = (children ?? '').split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('**') && p.endsWith('**') ? (
          <strong key={i} className={strongClass}>{p.slice(2, -2)}</strong>
        ) : (
          <Fill key={i}>{p}</Fill>
        ),
      )}
    </>
  )
}
