import renatoPhoto from '../assets/renato.webp'
import renatoCutout from '../assets/renato-recorte.webp'
import geral from '../content/geral.json'
import textosJson from '../content/textos.json'
import resultadosJson from '../content/resultados.json'
import depoimentosJson from '../content/depoimentos.json'
import planosJson from '../content/planos.json'
import faqJson from '../content/faq.json'

/**
 * Conteúdo da landing page.
 *
 * Os textos, fotos de alunos, planos, FAQ e SEO ficam em src/content/*.json
 * e são editados pelo painel em /admin (Decap CMS). Este arquivo só adapta
 * esses dados para os componentes.
 *
 * Tudo que estiver entre [COLCHETES] é provisório e aparece destacado na página.
 */

export const textos = textosJson

export const WHATSAPP_NUMBER = geral.whatsapp.replace(/\D/g, '')
export const WHATSAPP_DISPLAY = geral.whatsappExibicao
export const INSTAGRAM_URL = geral.instagramUrl
export const INSTAGRAM_HANDLE = geral.instagramUsuario

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const professional = {
  name: geral.nome,
  role: geral.profissao,
  education: geral.formacao,
  specialties: geral.especializacoes,
  experience: geral.experiencia,
  cref: geral.cref,
  audience: geral.publicoAlvo,
}

export const photos = {
  /** recorte sem fundo (WebP com transparência), usado no topo */
  hero: { src: renatoCutout, alt: `${geral.nome}, personal trainer, de braços cruzados com a camiseta da Renateam` },
  about: { src: renatoPhoto, alt: `Retrato de ${geral.nome}, personal trainer` },
}

/**
 * Enquanto true, a página mostra avisos de "exemplo" em resultados e depoimentos.
 * Publicar depoimentos ou resultados inventados como reais é publicidade enganosa
 * (CDC, art. 37) e infringe o código de ética do CONFEF.
 */
export const EXAMPLE_CONTENT = geral.conteudoDeExemplo

export type Body = { shoulders: number; waist: number; hips: number; arms: number; tone: number }

export type Transformation = {
  student: string
  duration: string
  goal: string
  metric: string
  /** fotos reais (antes/depois). Sem foto, a página mostra a ilustração. */
  before: string
  after: string
  illus: { before: Body; after: Body }
}

/** Ilustrações usadas quando um resultado ainda não tem foto. */
const illustrations: Transformation['illus'][] = [
  { before: { shoulders: 46, waist: 46, hips: 54, arms: 12, tone: 0 }, after: { shoulders: 44, waist: 33, hips: 47, arms: 10, tone: 1 } },
  { before: { shoulders: 44, waist: 34, hips: 38, arms: 9, tone: 0 }, after: { shoulders: 56, waist: 36, hips: 40, arms: 14, tone: 1 } },
  { before: { shoulders: 44, waist: 40, hips: 52, arms: 11, tone: 0 }, after: { shoulders: 45, waist: 33, hips: 50, arms: 10, tone: 1 } },
  { before: { shoulders: 52, waist: 54, hips: 52, arms: 14, tone: 0 }, after: { shoulders: 52, waist: 40, hips: 44, arms: 13, tone: 1 } },
  { before: { shoulders: 42, waist: 32, hips: 44, arms: 9, tone: 0 }, after: { shoulders: 44, waist: 32, hips: 54, arms: 10, tone: 1 } },
  { before: { shoulders: 48, waist: 46, hips: 46, arms: 11, tone: 0 }, after: { shoulders: 54, waist: 37, hips: 42, arms: 13, tone: 1 } },
]

export const illustrationAt = (i: number) => illustrations[i % illustrations.length]

export const transformations: Transformation[] = (resultadosJson.itens ?? []).map((r, i) => ({
  student: r.aluno,
  duration: r.tempo,
  goal: r.objetivo,
  metric: r.destaque ?? '',
  before: r.fotoAntes ?? '',
  after: r.fotoDepois ?? '',
  illus: illustrations[i % illustrations.length],
}))

export type Testimonial = { quote: string; name: string; detail: string; photo: string }

export const testimonials: Testimonial[] = (depoimentosJson.itens ?? []).map((d) => ({
  quote: d.texto,
  name: d.nome,
  detail: d.detalhe,
  photo: d.foto ?? '',
}))

export const steps = [
  {
    title: 'Avaliação inicial',
    text: 'Você conta seus objetivos, sua rotina, sua experiência com treino e quantos dias tem disponíveis.',
  },
  {
    title: 'Planejamento individualizado',
    text: 'Com base nessas informações, o Renato monta a estratégia de treino pensada para você.',
  },
  {
    title: 'Execução e acompanhamento',
    text: 'Você treina com orientação e suporte, e a sua evolução é acompanhada de perto.',
  },
  {
    title: 'Reavaliação e ajustes',
    text: 'O planejamento é revisado e adaptado conforme os resultados e as suas necessidades.',
  },
]

export type Differential = { title: string; text: string; icon: string; confirmed: boolean }

export const differentials: Differential[] = [
  { icon: 'target', title: 'Treino individualizado', text: 'Planejamento feito a partir dos seus objetivos, da sua rotina e do seu nível.', confirmed: true },
  { icon: 'eye', title: 'Acompanhamento 100%', text: 'Você não fica sozinho com uma planilha. A evolução é acompanhada do início ao fim.', confirmed: true },
  { icon: 'refresh', title: 'Reavaliação e ajustes', text: 'O treino muda quando você evolui, e não só quando o plano vence.', confirmed: true },
  { icon: 'calendar', title: 'Planos trimestrais e semestrais', text: 'Opções de prazo mais longo para dar tempo ao processo e pagar menos por mês.', confirmed: true },
  { icon: 'wallet', title: 'Facilidade de pagamento', text: '[Formas de pagamento: Pix, cartão, parcelamento. Confirmar.]', confirmed: true },
  { icon: 'tag', title: 'Valores promocionais', text: '[Descrever a condição promocional vigente.]', confirmed: true },
  // Itens abaixo só aparecem quando confirmados pelo Renato:
  { icon: 'video', title: 'Correção de execução por vídeo', text: 'Envie vídeos dos exercícios e receba correções.', confirmed: false },
  { icon: 'message', title: 'Suporte pelo WhatsApp', text: 'Tire dúvidas direto com o Renato.', confirmed: false },
  { icon: 'smartphone', title: 'Aplicativo de treino', text: 'Treinos organizados no app.', confirmed: false },
]

export type Plan = {
  id: string
  name: string
  months: number
  price: number
  duration: string
  features: string[]
}

export const plans: Plan[] = planosJson.itens.map((p) => ({
  id: p.id,
  name: p.nome,
  months: Number(p.meses) || 1,
  price: Number(p.preco) || 0,
  duration: p.duracao,
  features: p.beneficios,
}))

/** Plano em destaque, escolhido no painel. "nenhum" = sem destaque. */
export const recommendedPlanId: string | null = geral.planoRecomendado && geral.planoRecomendado !== 'nenhum' ? geral.planoRecomendado : null

export const faq = (faqJson.itens ?? []).map((f) => ({ q: f.pergunta, a: f.resposta }))

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'metodo', label: 'Método' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'acompanhamento', label: 'Acompanhamento' },
  { id: 'planos', label: 'Planos' },
  { id: 'faq', label: 'FAQ' },
]

export const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: v % 1 ? 2 : 0 })
