import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/** Um resultado de aluno (antes e depois), como fica salvo no banco. */
export type ResultRow = {
  id: string
  aluno: string
  tempo: string
  objetivo: string
  destaque: string
  foto_antes: string
  foto_depois: string
  ordem: number
  publicado: boolean
}

export type NewResult = Omit<ResultRow, 'id' | 'ordem'> & { id?: string; ordem?: number }

export interface ResultsStore {
  /** "supabase" = site no ar; "demo" = prévia, salva só neste navegador */
  mode: 'supabase' | 'demo'
  /** resultados públicos (visitantes) ou todos (admin logado) */
  list(all?: boolean): Promise<ResultRow[]>
  isSignedIn(): Promise<boolean>
  signIn(email: string, password: string): Promise<void>
  signOut(): Promise<void>
  save(row: NewResult): Promise<void>
  remove(id: string): Promise<void>
  reorder(ids: string[]): Promise<void>
  uploadPhoto(file: Blob, name: string): Promise<string>
}

const BUCKET = 'resultados'
const TABLE = 'resultados'

/* ───────────────────────────── Supabase (produção) */

function supabaseStore(client: SupabaseClient): ResultsStore {
  return {
    mode: 'supabase',
    async list(all = false) {
      let q = client.from(TABLE).select('*').order('ordem', { ascending: true }).order('created_at', { ascending: true })
      if (!all) q = q.eq('publicado', true)
      const { data, error } = await q
      if (error) throw error
      return (data ?? []) as ResultRow[]
    },
    async isSignedIn() {
      const { data } = await client.auth.getSession()
      return !!data.session
    },
    async signIn(email, password) {
      const { error } = await client.auth.signInWithPassword({ email, password })
      if (error) throw new Error('E-mail ou senha incorretos.')
    },
    async signOut() {
      await client.auth.signOut()
    },
    async save(row) {
      const { id, ...rest } = row
      const payload = { ...rest, ordem: rest.ordem ?? Date.now() % 1_000_000_000 }
      const { error } = id ? await client.from(TABLE).update(payload).eq('id', id) : await client.from(TABLE).insert(payload)
      if (error) throw error
    },
    async remove(id) {
      const { error } = await client.from(TABLE).delete().eq('id', id)
      if (error) throw error
    },
    async reorder(ids) {
      await Promise.all(ids.map((id, i) => client.from(TABLE).update({ ordem: i }).eq('id', id)))
    },
    async uploadPhoto(file, name) {
      const path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${name}`
      const { error } = await client.storage.from(BUCKET).upload(path, file, { contentType: file.type, cacheControl: '31536000' })
      if (error) throw error
      return client.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
    },
  }
}

/* ───────────────────────────── Demonstração (prévia) */

const DEMO_KEY = 'renato-demo-resultados'
const DEMO_SESSION = 'renato-demo-sessao'

function demoStore(seed: () => ResultRow[]): ResultsStore {
  const read = (): ResultRow[] => {
    try {
      const raw = localStorage.getItem(DEMO_KEY)
      if (raw) return JSON.parse(raw)
    } catch { /* sem armazenamento: usa os dados iniciais */ }
    return seed()
  }
  let memory = read()
  const write = (rows: ResultRow[]) => {
    memory = rows
    try { localStorage.setItem(DEMO_KEY, JSON.stringify(rows)) } catch { /* fica só na memória */ }
  }
  let signed = false
  try { signed = sessionStorage.getItem(DEMO_SESSION) === '1' } catch { /* ignore */ }

  return {
    mode: 'demo',
    async list(all = false) {
      const rows = [...memory].sort((a, b) => a.ordem - b.ordem)
      return all ? rows : rows.filter((r) => r.publicado)
    },
    async isSignedIn() { return signed },
    async signIn() {
      signed = true
      try { sessionStorage.setItem(DEMO_SESSION, '1') } catch { /* ignore */ }
    },
    async signOut() {
      signed = false
      try { sessionStorage.removeItem(DEMO_SESSION) } catch { /* ignore */ }
    },
    async save(row) {
      const rows = [...memory]
      if (row.id) {
        const i = rows.findIndex((r) => r.id === row.id)
        if (i >= 0) rows[i] = { ...rows[i], ...row, id: row.id } as ResultRow
      } else {
        rows.push({ ...row, id: crypto.randomUUID(), ordem: rows.length } as ResultRow)
      }
      write(rows)
    },
    async remove(id) { write(memory.filter((r) => r.id !== id)) },
    async reorder(ids) {
      write(memory.map((r) => ({ ...r, ordem: ids.indexOf(r.id) })))
    },
    async uploadPhoto(file) {
      return await new Promise<string>((res, rej) => {
        const fr = new FileReader()
        fr.onload = () => res(String(fr.result))
        fr.onerror = () => rej(fr.error)
        fr.readAsDataURL(file)
      })
    },
  }
}

/* ───────────────────────────── Escolha automática */

export function createResultsStore(seed: () => ResultRow[]): ResultsStore {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (url && key) return supabaseStore(createClient(url, key))
  return demoStore(seed)
}

/** Reduz a foto no navegador antes do envio (máx. 1200 px, WebP), para o site carregar rápido. */
export async function compressImage(file: File, max = 1200): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const w = Math.round(bmp.width * scale)
  const h = Math.round(bmp.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h)
  return await new Promise<Blob>((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error('Não foi possível processar a imagem.'))), 'image/webp', 0.85),
  )
}
