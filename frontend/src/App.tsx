import { useEffect, useState, type FormEvent } from 'react'
import { api, type Note } from './api'

type Status = 'checking' | 'online' | 'offline'

export default function App() {
  const [status, setStatus] = useState<Status>('checking')
  const [notes, setNotes] = useState<Note[]>([])
  const [draft, setDraft] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api
      .health()
      .then(() => {
        setStatus('online')
        return api.listNotes()
      })
      .then(setNotes)
      .catch(() => setStatus('offline'))
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const content = draft.trim()
    if (!content) return
    try {
      const note = await api.createNote(content)
      setNotes((prev) => [note, ...prev])
      setDraft('')
      setError(null)
    } catch (err) {
      setError(String(err))
    }
  }

  async function handleDelete(id: string) {
    try {
      await api.deleteNote(id)
      setNotes((prev) => prev.filter((n) => n.id !== id))
    } catch (err) {
      setError(String(err))
    }
  }

  const badge = {
    checking: 'bg-slate-200 text-slate-600',
    online: 'bg-emerald-100 text-emerald-700',
    offline: 'bg-rose-100 text-rose-700',
  }[status]

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-12 text-slate-800">
      <div className="mx-auto max-w-xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">OatNote</h1>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${badge}`}>
            API: {status}
          </span>
        </header>

        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="寫點什麼…"
            maxLength={500}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
          />
          <button
            type="submit"
            disabled={status !== 'online' || !draft.trim()}
            className="rounded-lg bg-amber-600 px-4 py-2 font-medium text-white hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            新增
          </button>
        </form>

        {error && <p className="mb-4 text-sm text-rose-600">{error}</p>}

        {status === 'offline' && (
          <p className="rounded-lg bg-rose-50 p-4 text-sm text-rose-700">
            連不到後端，請確認 FastAPI 有在 http://localhost:8000 執行。
          </p>
        )}

        <ul className="space-y-2">
          {notes.map((note) => (
            <li
              key={note.id}
              className="group flex items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm"
            >
              <div>
                <p className="whitespace-pre-wrap">{note.content}</p>
                <time className="text-xs text-slate-400">
                  {new Date(note.created_at).toLocaleString()}
                </time>
              </div>
              <button
                onClick={() => handleDelete(note.id)}
                className="text-sm text-slate-400 opacity-0 transition group-hover:opacity-100 hover:text-rose-600"
              >
                刪除
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
