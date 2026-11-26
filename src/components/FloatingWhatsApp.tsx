import { useEffect, useState } from 'react'
import { whatsappLink } from '../config/site'
import { WhatsAppIcon } from './ui'

const MSG = 'Olá, Renato! Vim pelo site e quero saber mais sobre a consultoria.'

/**
 * Celular: barra fixa no rodapé da tela com "Ver planos" e WhatsApp.
 * Computador: botão flutuante que se expande no hover.
 * Os dois aparecem depois da primeira dobra e somem quando o CTA final está visível.
 */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const cta = document.getElementById('contato')
      const nearCta = cta ? cta.getBoundingClientRect().top < window.innerHeight * 0.85 && cta.getBoundingClientRect().bottom > 0 : false
      setShow(window.scrollY > window.innerHeight * 0.7 && !nearCta)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      {/* Celular */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-bone/10 bg-ink/95 backdrop-blur-md transition-transform duration-300 md:hidden ${
          show ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 10px)',
          paddingTop: 10,
          paddingLeft: 'max(16px, env(safe-area-inset-left, 0px))',
          paddingRight: 'max(16px, env(safe-area-inset-right, 0px))',
        }}
        aria-hidden={!show}
      >
        <div className="flex gap-2.5">
          <a href="#planos" tabIndex={show ? 0 : -1} className="btn-ghost min-h-[46px] flex-1 px-3 text-[14px]">
            Ver planos
          </a>
          <a
            href={whatsappLink(MSG)}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={show ? 0 : -1}
            className="btn-primary min-h-[46px] flex-[1.6] px-3 text-[14px]"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Computador */}
      <a
        href={whatsappLink(MSG)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com o Renato no WhatsApp"
        tabIndex={show ? 0 : -1}
        className={`group fixed z-40 hidden items-center bg-volt text-ink shadow-[0_14px_30px_-10px_rgba(0,0,0,.7)] transition-all duration-300 hover:bg-[#FFD43B] md:flex ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{ right: 'calc(env(safe-area-inset-right, 0px) + 24px)', bottom: 'calc(env(safe-area-inset-bottom, 0px) + 24px)' }}
      >
        <span className="relative grid h-14 w-14 place-items-center">
          <span className="absolute inset-0 animate-ping bg-volt/40 [animation-duration:2.4s]" aria-hidden="true" />
          <WhatsAppIcon className="relative h-7 w-7" />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-semibold transition-all duration-300 group-hover:max-w-[180px] group-hover:pr-5">
          Falar com o Renato
        </span>
      </a>
    </>
  )
}
