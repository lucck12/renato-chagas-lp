import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Results } from './components/Results'
import { Testimonials } from './components/Testimonials'
import { Method } from './components/Method'
import { Differentials } from './components/Differentials'
import { About } from './components/About'
import { Tracking } from './components/Tracking'
import { Plans } from './components/Plans'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { useReveal } from './hooks/useReveal'
import { ResultsProvider } from './lib/ResultsContext'
import { AdminGate } from './admin/AdminPanel'

export default function App() {
  useReveal()
  return (
    <ResultsProvider>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-volt focus:px-4 focus:py-2 focus:text-ink">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Results />
        <Testimonials />
        <Method />
        <Differentials />
        <About />
        <Tracking />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <AdminGate />
    </ResultsProvider>
  )
}
