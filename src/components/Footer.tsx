import { useEffect, useRef, useState } from 'react'
import { Instagram, X } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, navItems, professional, whatsappLink } from '../config/site'
import { Logo } from './Header'
import { Fill, WhatsAppIcon } from './ui'

export function Footer() {
  const [privacy, setPrivacy] = useState(false)
  return (
    <footer className="border-t border-bone/10 bg-ink pb-[calc(env(safe-area-inset-bottom,0px)+96px)] pt-16 md:pb-[calc(env(safe-area-inset-bottom,0px)+32px)]">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-bone-muted">
              Consultoria online de musculação com treino individualizado e acompanhamento 100%.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-bone-dim">
              {professional.role} · {professional.education}
              <br />
              <Fill>{professional.cref}</Fill>
            </p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-3">
            <p className="eyebrow text-bone-dim">Navegação</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-[14.5px] text-bone-muted transition-colors hover:text-volt">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-bone-dim">Contato</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappLink('Olá, Renato! Vim pelo site.')} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-[15px]">
                  <WhatsAppIcon className="h-5 w-5 text-volt" />
                  <span className="transition-colors group-hover:text-volt">WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-[15px]">
                  <Instagram className="h-5 w-5 text-volt" aria-hidden="true" />
                  <span className="transition-colors group-hover:text-volt">{INSTAGRAM_HANDLE}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-bone/10 pt-6 text-[12.5px] text-bone-dim md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Renato Chagas. Todos os direitos reservados.</p>
          <button type="button" onClick={() => setPrivacy(true)} className="self-start underline-offset-4 transition-colors hover:text-volt hover:underline md:self-auto">
            Política de privacidade
          </button>
        </div>
        <p className="mt-4 max-w-3xl text-[11.5px] leading-relaxed text-bone-dim/80">
          As informações deste site não substituem avaliação médica. Os resultados variam de pessoa para pessoa.
        </p>
      </div>
      {privacy && <PrivacyDialog onClose={() => setPrivacy(false)} />}
    </footer>
  )
}

function PrivacyDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-ink/85 p-4 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="privacy-title" className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-bone/15 bg-ink-800 p-7 md:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="privacy-title" className="display text-[34px]">Política de privacidade</h2>
          <button ref={ref} type="button" onClick={onClose} aria-label="Fechar" className="grid h-10 w-10 shrink-0 place-items-center hover:text-volt">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-bone-muted">
          <p className="bg-volt/10 p-3 font-mono text-[11px] uppercase tracking-[0.1em] text-volt">Modelo provisório · revisar antes de publicar</p>
          <p>Este site não coleta nem armazena dados pessoais. O formulário de contato apenas monta uma mensagem que é aberta no WhatsApp, e o envio depende de você.</p>
          <p>As conversas pelo WhatsApp e pelo Instagram seguem as políticas de privacidade dessas plataformas. As informações que você compartilhar com o Renato são usadas somente para o atendimento e a prescrição do seu treino.</p>
          <p>Fotos e depoimentos de alunos são publicados somente com autorização. Para pedir a remoção de qualquer conteúdo, entre em contato pelo WhatsApp {WHATSAPP_DISPLAY}.</p>
          <p><Fill>[Se o site passar a usar ferramentas de análise ou anúncios, como Google Analytics ou Meta Pixel, descrever aqui.]</Fill></p>
        </div>
      </div>
    </div>
  )
}
