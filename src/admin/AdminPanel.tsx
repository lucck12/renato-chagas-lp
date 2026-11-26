import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowUp, Check, ImagePlus, LoaderCircle, LogOut, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useResults } from '../lib/ResultsContext'
import { compressImage, type NewResult, type ResultRow } from '../lib/resultsStore'

/**
 * Área do admin dentro da própria página.
 * Abre em seusite.com.br/#admin. Visitantes não veem nenhum botão ou link para ela.
 */
export function AdminGate() {
  const { store } = useResults()
  const [open, setOpen] = useState(false)
  const [signed, setSigned] = useState(false)

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === '#admin')
    sync()
    window.addEventListener('hashchange', sync)
    void store.isSignedIn().then(setSigned)
    return () => window.removeEventListener('hashchange', sync)
  }, [store])

  const close = useCallback(() => {
    setOpen(false)
    if (window.location.hash === '#admin') history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  return (
    <>
      {signed && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed z-40 flex items-center gap-2 border border-volt/50 bg-ink/90 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-volt backdrop-blur-sm transition-colors hover:bg-volt hover:text-ink"
          style={{ left: 'calc(env(safe-area-inset-left, 0px) + 16px)', bottom: 'calc(env(safe-area-inset-bottom, 0px) + 84px)' }}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Admin
        </button>
      )}
      {open && <AdminPanel onClose={close} onSignedChange={setSigned} />}
    </>
  )
}

function AdminPanel({ onClose, onSignedChange }: { onClose: () => void; onSignedChange: (v: boolean) => void }) {
  const { store } = useResults()
  const [signed, setSigned] = useState<boolean | null>(null)

  useEffect(() => {
    void store.isSignedIn().then(setSigned)
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [store, onClose])

  const update = (v: boolean) => {
    setSigned(v)
    onSignedChange(v)
  }

  return (
    <div role="dialog" aria-modal="true" aria-label="Área do admin" className="fixed inset-0 z-[90] overflow-y-auto bg-ink text-bone">
      <header
        className="sticky top-0 z-10 border-b border-bone/10 bg-ink/95 backdrop-blur-md"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center bg-volt text-ink" aria-hidden="true">
              <span className="display text-[15px]">RC</span>
            </span>
            <div className="leading-none">
              <p className="display text-[17px]">Área do admin</p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-bone-dim">Antes e depois</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {signed && (
              <button
                type="button"
                onClick={async () => { await store.signOut(); update(false) }}
                className="flex h-10 items-center gap-2 px-3 text-[13px] text-bone-muted transition-colors hover:text-volt"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Sair</span>
              </button>
            )}
            <button type="button" onClick={onClose} className="flex h-10 items-center gap-2 border border-bone/20 px-3 text-[13px] transition-colors hover:border-volt hover:text-volt">
              <X className="h-4 w-4" aria-hidden="true" /> <span className="whitespace-nowrap">Ver o site</span>
            </button>
          </div>
        </div>
      </header>

      {store.mode === 'demo' && (
        <div className="border-b border-volt/30 bg-volt/10">
          <p className="wrap py-2.5 text-[12.5px] leading-snug text-volt">
            Modo demonstração: as mudanças ficam salvas só neste navegador. No site publicado, elas vão para o banco de dados e aparecem para todos.
          </p>
        </div>
      )}

      <div className="wrap pb-24 pt-8" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 96px)' }}>
        {signed === null ? (
          <p className="flex items-center gap-2 text-bone-muted"><LoaderCircle className="h-4 w-4 animate-spin" /> Carregando…</p>
        ) : signed ? (
          <Manager />
        ) : (
          <Login onDone={() => update(true)} />
        )}
      </div>
    </div>
  )
}

/* ───────────────────────────── Login */

function Login({ onDone }: { onDone: () => void }) {
  const { store } = useResults()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await store.signIn(email.trim(), password)
      onDone()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto mt-6 grid max-w-sm gap-5" noValidate>
      <div>
        <h1 className="display text-[40px]">Entrar</h1>
        <p className="mt-2 text-[14.5px] text-bone-muted">Acesso restrito ao administrador do site.</p>
      </div>
      {store.mode === 'demo' ? (
        <button type="submit" className="btn-primary w-full" disabled={busy}>Entrar na demonstração</button>
      ) : (
        <>
          <Field label="E-mail" id="adm-email">
            <input id="adm-email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
          </Field>
          <Field label="Senha" id="adm-pass">
            <input id="adm-pass" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} />
          </Field>
          {error && <p role="alert" className="text-[13.5px] text-volt">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={busy || !email || !password}>
            {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null} Entrar
          </button>
        </>
      )}
    </form>
  )
}

/* ───────────────────────────── Lista de resultados */

function Manager() {
  const { store, refresh } = useResults()
  const [rows, setRows] = useState<ResultRow[] | null>(null)
  const [editing, setEditing] = useState<ResultRow | 'new' | null>(null)
  const [confirmDel, setConfirmDel] = useState<string | null>(null)
  const [toast, setToast] = useState('')
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setRows(await store.list(true))
    } catch {
      setError('Não foi possível carregar os resultados. Verifique a conexão e tente de novo.')
      setRows([])
    }
  }, [store])

  useEffect(() => { void load() }, [load])

  const notify = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(''), 2600)
  }

  const afterChange = async (msg: string) => {
    await load()
    await refresh()
    notify(msg)
  }

  const move = async (i: number, d: number) => {
    if (!rows) return
    const next = [...rows]
    const j = i + d
    if (j < 0 || j >= next.length) return
    ;[next[i], next[j]] = [next[j], next[i]]
    setRows(next)
    await store.reorder(next.map((r) => r.id))
    await refresh()
  }

  if (editing) {
    return (
      <Editor
        initial={editing === 'new' ? null : editing}
        nextOrder={rows?.length ?? 0}
        onCancel={() => setEditing(null)}
        onSaved={async () => { setEditing(null); await afterChange('Resultado salvo e publicado no site.') }}
      />
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-[clamp(2rem,6vw,3rem)]">Antes e depois</h1>
          <p className="mt-1 text-[14.5px] text-bone-muted">
            {rows ? `${rows.length} ${rows.length === 1 ? 'resultado' : 'resultados'}` : 'Carregando…'} · a ordem aqui é a ordem do carrossel.
          </p>
        </div>
        <button type="button" onClick={() => setEditing('new')} className="btn-primary">
          <Plus className="h-4 w-4" aria-hidden="true" /> Novo resultado
        </button>
      </div>

      {error && <p role="alert" className="mt-6 text-volt">{error}</p>}

      {rows && rows.length === 0 && !error && (
        <div className="mt-10 border border-dashed border-bone/20 p-10 text-center">
          <p className="text-bone-muted">Nenhum resultado cadastrado ainda. Enquanto isso, o site mostra os exemplos.</p>
        </div>
      )}

      <ul className="mt-8 divide-y divide-bone/10 border-y border-bone/10">
        {rows?.map((r, i) => (
          <li key={r.id} className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap">
            <div className="flex shrink-0 gap-1">
              <Thumb src={r.foto_antes} label="Antes" />
              <Thumb src={r.foto_depois} label="Depois" accent />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[16px] font-semibold">{r.aluno}</p>
              <p className="truncate text-[13.5px] text-bone-muted">{[r.tempo, r.destaque, r.objetivo].filter(Boolean).join(' · ')}</p>
              {!r.publicado && <span className="mt-1 inline-block border border-bone/20 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-dim">Oculto no site</span>}
            </div>
            {confirmDel === r.id ? (
              <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
                <span className="text-[13px] text-bone-muted">Excluir este resultado?</span>
                <button type="button" onClick={async () => { setConfirmDel(null); await store.remove(r.id); await afterChange('Resultado excluído.') }} className="h-9 bg-volt px-3 text-[13px] font-semibold text-ink">Excluir</button>
                <button type="button" onClick={() => setConfirmDel(null)} className="h-9 border border-bone/20 px-3 text-[13px]">Cancelar</button>
              </div>
            ) : (
              <div className="flex w-full items-center justify-end gap-1 sm:w-auto">
                <IconBtn label="Subir" onClick={() => move(i, -1)} disabled={i === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn label="Descer" onClick={() => move(i, 1)} disabled={i === rows.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn label="Editar" onClick={() => setEditing(r)}><Pencil className="h-4 w-4" /></IconBtn>
                <IconBtn label="Excluir" onClick={() => setConfirmDel(r.id)}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            )}
          </li>
        ))}
      </ul>

      {toast && (
        <div role="status" className="fixed left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2 bg-volt px-4 py-3 text-[14px] font-semibold text-ink shadow-xl" style={{ bottom: 'calc(env(safe-area-inset-bottom, 0px) + 24px)' }}>
          <Check className="h-4 w-4" aria-hidden="true" /> {toast}
        </div>
      )}
    </div>
  )
}

/* ───────────────────────────── Formulário */

type PhotoState = { url: string; file: File | null }

function Editor({ initial, nextOrder, onCancel, onSaved }: { initial: ResultRow | null; nextOrder: number; onCancel: () => void; onSaved: () => void }) {
  const { store } = useResults()
  const [aluno, setAluno] = useState(initial?.aluno ?? '')
  const [tempo, setTempo] = useState(initial?.tempo ?? '')
  const [objetivo, setObjetivo] = useState(initial?.objetivo ?? '')
  const [destaque, setDestaque] = useState(initial?.destaque ?? '')
  const [publicado, setPublicado] = useState(initial?.publicado ?? true)
  const [autorizado, setAutorizado] = useState(!!initial)
  const [antes, setAntes] = useState<PhotoState>({ url: initial?.foto_antes ?? '', file: null })
  const [depois, setDepois] = useState<PhotoState>({ url: initial?.foto_depois ?? '', file: null })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!aluno.trim()) return setError('Preencha o nome do aluno.')
    if (!antes.url || !depois.url) return setError('Envie as duas fotos, antes e depois.')
    if (!autorizado) return setError('Confirme que o aluno autorizou a publicação.')
    setBusy(true)
    setError('')
    try {
      const up = async (p: PhotoState, tag: string) => (p.file ? await store.uploadPhoto(await compressImage(p.file), `${tag}.webp`) : p.url)
      const [fa, fd] = await Promise.all([up(antes, 'antes'), up(depois, 'depois')])
      const row: NewResult = {
        id: initial?.id,
        aluno: aluno.trim(),
        tempo: tempo.trim(),
        objetivo: objetivo.trim(),
        destaque: destaque.trim(),
        foto_antes: fa,
        foto_depois: fd,
        publicado,
        ordem: initial?.ordem ?? nextOrder,
      }
      await store.save(row)
      onSaved()
    } catch (err) {
      setError(err instanceof Error && err.message ? `Não foi possível salvar: ${err.message}` : 'Não foi possível salvar. Tente de novo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-3xl">
      <button type="button" onClick={onCancel} className="text-[13.5px] text-bone-muted transition-colors hover:text-volt">← Voltar para a lista</button>
      <h1 className="display mt-3 text-[clamp(2rem,6vw,3rem)]">{initial ? 'Editar resultado' : 'Novo resultado'}</h1>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
        <PhotoInput label="Foto ANTES" id="adm-antes" value={antes} onChange={setAntes} />
        <PhotoInput label="Foto DEPOIS" id="adm-depois" value={depois} onChange={setDepois} accent />
      </div>
      <p className="mt-2 text-[12.5px] text-bone-dim">Dica: fotos verticais, com o mesmo enquadramento e a mesma luz. As imagens são reduzidas automaticamente antes do envio.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Nome do aluno (ou iniciais)" id="adm-aluno">
          <input id="adm-aluno" value={aluno} onChange={(e) => setAluno(e.target.value)} placeholder="Ex.: Juliana M." className={inputCls} />
        </Field>
        <Field label="Tempo de acompanhamento" id="adm-tempo">
          <input id="adm-tempo" value={tempo} onChange={(e) => setTempo(e.target.value)} placeholder="Ex.: 16 semanas" className={inputCls} />
        </Field>
        <Field label="Objetivo alcançado" id="adm-obj">
          <input id="adm-obj" value={objetivo} onChange={(e) => setObjetivo(e.target.value)} placeholder="Ex.: Emagrecimento" className={inputCls} />
        </Field>
        <Field label="Número em destaque (opcional)" id="adm-dest">
          <input id="adm-dest" value={destaque} onChange={(e) => setDestaque(e.target.value)} placeholder="Ex.: −9 kg" className={inputCls} />
        </Field>
      </div>

      <div className="mt-8 grid gap-3">
        <Check2 id="adm-pub" checked={publicado} onChange={setPublicado} label="Mostrar no site" />
        <Check2 id="adm-aut" checked={autorizado} onChange={setAutorizado} label="O aluno autorizou a publicação das fotos" />
      </div>

      {error && <p role="alert" className="mt-6 text-[14px] text-volt">{error}</p>}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={busy} className="btn-primary sm:min-w-[220px]">
          {busy ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Enviando…</> : <><Check className="h-4 w-4" /> Salvar e publicar</>}
        </button>
        <button type="button" onClick={onCancel} className="btn-ghost">Cancelar</button>
      </div>
    </form>
  )
}

function PhotoInput({ label, id, value, onChange, accent = false }: { label: string; id: string; value: PhotoState; onChange: (v: PhotoState) => void; accent?: boolean }) {
  const ref = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const pick = (file?: File) => {
    if (!file || !file.type.startsWith('image/')) return
    if (value.file && value.url.startsWith('blob:')) URL.revokeObjectURL(value.url)
    onChange({ url: URL.createObjectURL(file), file })
  }
  return (
    <div>
      <label htmlFor={id} className={`eyebrow ${accent ? 'text-volt' : 'text-bone-dim'}`}>{label}</label>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]) }}
        className={`group relative mt-2 grid aspect-[3/4] w-full place-items-center overflow-hidden border transition-colors ${
          drag ? 'border-volt bg-volt/10' : 'border-dashed border-bone/25 bg-ink-800 hover:border-volt'
        }`}
      >
        {value.url ? (
          <>
            <img src={value.url} alt={label} className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink/85 px-2.5 py-1 text-[12px] opacity-0 transition-opacity group-hover:opacity-100">Trocar foto</span>
          </>
        ) : (
          <span className="flex flex-col items-center gap-2 px-3 text-center text-[13px] text-bone-muted">
            <ImagePlus className="h-7 w-7 text-volt" aria-hidden="true" />
            Toque para escolher
            <span className="hidden text-[11.5px] text-bone-dim sm:block">ou arraste a foto aqui</span>
          </span>
        )}
      </button>
      <input ref={ref} id={id} type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
    </div>
  )
}

/* ───────────────────────────── Peças pequenas */

const inputCls = 'mt-2 w-full border-b border-bone/25 bg-transparent py-2.5 text-[16px] outline-none transition-colors placeholder:text-bone-dim focus:border-volt'

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-bone-dim">{label}</label>
      {children}
    </div>
  )
}

function Check2({ id, checked, onChange, label }: { id: string; checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-3 text-[15px]">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="grid h-5 w-5 place-items-center border border-bone/30 text-ink transition-colors peer-checked:border-volt peer-checked:bg-volt peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-volt">
        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
      {label}
    </label>
  )
}

function Thumb({ src, label, accent = false }: { src: string; label: string; accent?: boolean }) {
  return (
    <span className="relative block h-16 w-12 overflow-hidden bg-ink-700">
      {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-[9px] text-bone-dim">sem foto</span>}
      <span className={`absolute bottom-0 left-0 px-1 font-mono text-[8px] uppercase ${accent ? 'bg-volt text-ink' : 'bg-ink text-bone'}`}>{label}</span>
    </span>
  )
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-10 w-10 place-items-center border border-bone/15 transition-colors hover:border-volt hover:text-volt disabled:opacity-30 disabled:hover:border-bone/15 disabled:hover:text-bone"
    >
      {children}
    </button>
  )
}
