import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { transformations as fallback, illustrationAt, type Transformation } from '../config/site'
import { createResultsStore, type ResultRow, type ResultsStore } from './resultsStore'

type Ctx = {
  store: ResultsStore
  /** resultados prontos para a seção da página */
  items: Transformation[]
  refresh: () => Promise<void>
}

const ResultsCtx = createContext<Ctx | null>(null)

const seed = (): ResultRow[] =>
  fallback.map((t, i) => ({
    id: `exemplo-${i + 1}`,
    aluno: t.student,
    tempo: t.duration,
    objetivo: t.goal,
    destaque: t.metric,
    foto_antes: t.before,
    foto_depois: t.after,
    ordem: i,
    publicado: true,
  }))

export const toTransformation = (r: ResultRow, i: number): Transformation => ({
  student: r.aluno,
  duration: r.tempo,
  goal: r.objetivo,
  metric: r.destaque ?? '',
  before: r.foto_antes ?? '',
  after: r.foto_depois ?? '',
  illus: illustrationAt(i),
})

export function ResultsProvider({ children }: { children: ReactNode }) {
  const store = useMemo(() => createResultsStore(seed), [])
  const [items, setItems] = useState<Transformation[]>(fallback)

  const refresh = useCallback(async () => {
    try {
      const rows = await store.list()
      setItems(rows.length ? rows.map(toTransformation) : fallback)
    } catch {
      setItems(fallback) // sem conexão: mantém o conteúdo do site
    }
  }, [store])

  useEffect(() => { void refresh() }, [refresh])

  return <ResultsCtx.Provider value={{ store, items, refresh }}>{children}</ResultsCtx.Provider>
}

export function useResults() {
  const ctx = useContext(ResultsCtx)
  if (!ctx) throw new Error('useResults fora do ResultsProvider')
  return ctx
}
