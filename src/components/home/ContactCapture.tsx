import { useState, type FormEvent } from 'react'
import { sendLead } from '../../lib/leads'

// Campo de mail del hero: deja el contacto y listo, sin cuestionario.
export default function ContactCapture() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await sendLead({ source: 'Inicio', email })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="mx-auto mt-8 inline-block rounded-md border border-sky-soft bg-sky-pale px-4 py-2.5 text-[0.9375rem]">
        ✓ Gracias. Te vamos a escribir a <b>{email}</b>.
      </p>
    )
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="mx-auto mt-8 flex max-w-[520px] flex-col gap-2 rounded-md border border-ink/10 bg-cream-light p-1.5 shadow-lg sm:flex-row"
      >
        <label htmlFor="hero-email" className="sr-only">Tu mail</label>
        <input
          id="hero-email"
          type="email"
          required
          autoComplete="email"
          placeholder="tu@empresa.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-ink outline-none placeholder:text-ink/50 sm:py-0"
        />
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-70">
          {status === 'sending' ? 'Enviando…' : 'Quiero que me contacten'}
        </button>
      </form>
      <p className="mt-3 text-[0.8125rem] text-ink/60">
        {status === 'error' ? 'No pudimos enviarlo. Probá de nuevo en un momento.' : 'Dejanos tu mail y te escribimos.'}
      </p>
    </>
  )
}
