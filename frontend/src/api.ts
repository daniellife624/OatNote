export interface Note {
  id: string
  content: string
  created_at: string
}

const BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await res.text()}`)
  }
  return (res.status === 204 ? undefined : await res.json()) as T
}

export const api = {
  health: () => request<{ status: string }>('/health'),
  listNotes: () => request<Note[]>('/notes'),
  createNote: (content: string) =>
    request<Note>('/notes', { method: 'POST', body: JSON.stringify({ content }) }),
  deleteNote: (id: string) => request<void>(`/notes/${id}`, { method: 'DELETE' }),
}
