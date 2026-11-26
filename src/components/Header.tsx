import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#inicio" className={`flex items-center gap-3 ${className}`} aria-label="Renato Chagas, voltar ao início">
      <span className="grid h-9 w-9 place-items-center bg-volt text-ink" aria-hidden="true">
        <span className="display text-[17px] leading-none">RC</span>
      </span>
      <span className="leading-none">
        <span className="display block text-[19px] tracking-[0.01em]">Renato Chagas</span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone-dim">Consultoria de musculação</span>
      </span>
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Destaca no menu a seção visível
  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-bone/10 bg-ink/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative py-2 text-[14px] font-medium transition-colors hover:text-volt ${
                    active === n.id ? 'text-bone' : 'text-bone-muted'
                  }`}
                >
                  {n.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] bg-volt transition-all duration-300 ${active === n.id ? 'w-full' : 'w-0'}`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink('Olá, Renato! Vim pelo site e quero saber mais sobre a consultoria.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden min-h-[42px] px-4 text-[14px] sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-bone transition-colors hover:text-volt lg:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-bone/10 bg-ink lg:hidden"
      >
        <nav aria-label="Navegação mobile" className="wrap flex h-full flex-col justify-between pb-10 pt-6">
          <ul className="flex flex-col">
            {navItems.map((n, i) => (
              <li key={n.id} className="border-b border-bone/10">
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="hero-fade flex items-baseline gap-4 py-4 transition-colors hover:text-volt active:text-volt"
                  style={{ animationDelay: `${60 + i * 45}ms` }}
                >
                  <span className="font-mono text-[11px] text-bone-dim">{String(i + 1).padStart(2, '0')}</span>
                  <span className="display text-[34px]">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink('Olá, Renato! Vim pelo site e quero saber mais sobre a consultoria.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 w-full"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar com o Renato no WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
