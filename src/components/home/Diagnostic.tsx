import { useEffect, useRef, useState } from 'react'
import { sendLead } from '../../lib/leads'

type Option = { label: string; hint?: string }
type Step =
  | { id: 'datos'; kind: 'fields'; title: string; hint: string }
  | { id: string; kind: 'one' | 'many'; title: string; hint?: string; columns?: 2; options: Option[] }
  | { id: 'perfil'; kind: 'groups'; title: string; groups: { id: string; label: string; options: string[] }[] }

const steps: Step[] = [
  { id: 'datos', kind: 'fields', title: 'Empecemos por vos', hint: 'Para saber con quién vamos a hablar.' },
  {
    id: 'para',
    kind: 'one',
    title: '¿Para qué empresa es?',
    options: [
      { label: 'Mi empresa', hint: 'Trabajo en ella o soy dueño' },
      { label: 'La empresa de un cliente', hint: 'Soy consultor, implementador o software factory' },
    ],
  },
  {
    id: 'perfil',
    kind: 'groups',
    title: 'Contanos de la empresa',
    groups: [
      {
        id: 'rubro',
        label: 'Rubro',
        options: ['Comercio', 'Industria y producción', 'Servicios profesionales', 'Salud', 'Logística y transporte', 'Construcción', 'Gastronomía y hotelería', 'Tecnología', 'Otro'],
      },
      { id: 'personas', label: '¿Cuántas personas trabajan?', options: ['1 a 10', '11 a 50', '51 a 200', 'Más de 200'] },
    ],
  },
  {
    id: 'area',
    kind: 'one',
    columns: 2,
    title: '¿Qué área querés ordenar primero?',
    options: ['Administración y finanzas', 'Ventas y atención', 'Operaciones y producción', 'Compras y logística', 'Recursos humanos', 'Todavía no sé'].map((label) => ({ label })),
  },
  {
    id: 'documentacion',
    kind: 'one',
    title: '¿Cómo están documentados hoy los procesos?',
    options: [
      { label: 'No hay nada escrito', hint: 'Está en la cabeza de cada persona' },
      { label: 'Algunas cosas sueltas', hint: 'Documentos, planillas o mensajes' },
      { label: 'Hay manuales, pero desactualizados' },
      { label: 'Están documentados y al día' },
    ],
  },
  {
    id: 'resolver',
    kind: 'many',
    title: '¿Qué te gustaría resolver?',
    hint: 'Podés elegir varias.',
    options: [
      'Que el trabajo no dependa de pocas personas',
      'Que cada ingreso aprenda más rápido',
      'Dejar de repetir los mismos errores',
      'Delegar sin tener que estar encima',
      'Certificar normas, como ISO 9001',
      'Implementar un sistema o IA',
    ].map((label) => ({ label })),
  },
]

type Contact = { nombre: string; email: string; empresa: string; whatsapp: string }
type Answers = Record<string, string | string[]>

const optionClass = (selected: boolean) =>
  [
    'w-full rounded-md border bg-white px-3.5 py-3 text-left text-[0.9375rem] font-medium text-ink transition-colors',
    selected ? 'border-ink bg-cream shadow-[inset_0_0_0_1px_#1A1E23]' : 'border-ink/15 hover:border-ink/40',
  ].join(' ')

const inputClass = 'mt-1 w-full rounded-sm border border-ink/20 bg-white px-3 py-2.5 text-base text-ink outline-none focus:border-ink'

function summary(contact: Contact, answers: Answers, perfil: Record<string, string>) {
  const lines = [
    `Nombre: ${contact.nombre}`,
    `Mail: ${contact.email}`,
    `Empresa: ${contact.empresa}`,
    `WhatsApp: ${contact.whatsapp || '—'}`,
    `Para: ${answers.para ?? '—'}`,
    `Rubro: ${perfil.rubro ?? '—'}`,
    `Personas: ${perfil.personas ?? '—'}`,
    `Área a ordenar: ${answers.area ?? '—'}`,
    `Documentación hoy: ${answers.documentacion ?? '—'}`,
    `Quiere resolver: ${((answers.resolver as string[]) ?? []).join('; ') || '—'}`,
  ]
  return lines.join('\n')
}

// Se monta al abrirse, así cada apertura arranca de cero con el mail que haya escrito en la página.
export default function Diagnostic({ initialEmail, onClose }: { initialEmail: string; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const [contact, setContact] = useState<Contact>({ nombre: '', email: initialEmail, empresa: '', whatsapp: '' })
  const [answers, setAnswers] = useState<Answers>({})
  const [perfil, setPerfil] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  useEffect(() => {
    dialogRef.current?.querySelector<HTMLElement>('input, button.opt, h2')?.focus()
  }, [index, status])

  const total = steps.length
  const step = steps[index]
  const isLast = index === total - 1
  const contactReady = contact.nombre.trim() && contact.empresa.trim() && /\S+@\S+\.\S+/.test(contact.email)

  async function submit() {
    setStatus('sending')
    try {
      await sendLead({
        source: 'Diagnóstico',
        email: contact.email,
        name: contact.nombre,
        company: contact.empresa,
        teamSize: perfil.personas,
        message: summary(contact, answers, perfil),
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  function next() {
    if (isLast) void submit()
    else setIndex((i) => i + 1)
  }

  function choose(id: string, label: string, many: boolean) {
    if (many) {
      setAnswers((prev) => {
        const current = (prev[id] as string[]) ?? []
        return { ...prev, [id]: current.includes(label) ? current.filter((x) => x !== label) : [...current, label] }
      })
      return
    }
    setAnswers((prev) => ({ ...prev, [id]: label }))
    setIndex((i) => Math.min(i + 1, total - 1))
  }

  const sent = status === 'sent'
  const progress = sent ? 100 : ((index + 1) / total) * 100

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-title"
        className="max-h-[calc(100dvh-2rem)] w-full max-w-[620px] overflow-auto rounded-xl bg-cream-light p-6 text-ink shadow-lg sm:p-8"
      >
        <div className="mb-7 flex items-center gap-3.5">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-cream-muted">
            <div className="h-full bg-coral transition-[width] duration-200" style={{ width: `${progress}%` }} />
          </div>
          <span className="whitespace-nowrap text-[0.8125rem] text-ink/60">{sent ? 'Listo' : `${index + 1} de ${total}`}</span>
          <button type="button" onClick={onClose} aria-label="Cerrar" className="text-xl leading-none text-ink/60 hover:text-ink">✕</button>
        </div>

        {sent ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-sky-soft text-2xl" aria-hidden="true">✓</div>
            <h2 id="diagnostic-title" tabIndex={-1} className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em]">
              Listo{contact.nombre ? `, ${contact.nombre.split(' ')[0]}` : ''}. Te vamos a escribir.
            </h2>
            <p className="mt-2 text-[0.9375rem] text-ink/70">
              Revisamos tus respuestas y te contactamos a <b>{contact.email}</b> para coordinar la charla de diagnóstico.
            </p>
            <button type="button" onClick={onClose} className="btn btn-primary mt-7">Volver al inicio</button>
          </div>
        ) : (
          <>
            <h2 id="diagnostic-title" tabIndex={-1} className="font-display text-[1.75rem] font-medium leading-tight tracking-[-0.02em]">{step.title}</h2>
            {'hint' in step && step.hint && <p className="mt-1.5 text-[0.9375rem] text-ink/70">{step.hint}</p>}

            {step.kind === 'fields' && (
              <div className="mt-5 grid gap-3">
                {([
                  ['nombre', 'Nombre', 'name', 'text'],
                  ['email', 'Mail de trabajo', 'email', 'email'],
                  ['empresa', 'Empresa', 'organization', 'text'],
                  ['whatsapp', 'WhatsApp (opcional)', 'tel', 'tel'],
                ] as const).map(([key, label, autoComplete, type]) => (
                  <label key={key} className="text-[0.8125rem] font-semibold">
                    {label}
                    <input
                      type={type}
                      autoComplete={autoComplete}
                      value={contact[key]}
                      onChange={(e) => setContact({ ...contact, [key]: e.target.value })}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            )}

            {(step.kind === 'one' || step.kind === 'many') && (
              <div className={`mt-5 grid gap-2 ${step.columns === 2 ? 'sm:grid-cols-2' : ''}`}>
                {step.options.map((o) => {
                  const value = answers[step.id]
                  const selected = Array.isArray(value) ? value.includes(o.label) : value === o.label
                  return (
                    <button
                      key={o.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(step.id, o.label, step.kind === 'many')}
                      className={`opt ${optionClass(selected)}`}
                    >
                      {o.label}
                      {o.hint && <span className="mt-0.5 block text-[0.8125rem] font-normal text-ink/60">{o.hint}</span>}
                    </button>
                  )
                })}
              </div>
            )}

            {step.kind === 'groups' && step.groups.map((g) => (
                <div key={g.id}>
                  <p className="mb-2 mt-5 text-[0.8125rem] font-semibold">{g.label}</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {g.options.map((o) => (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={perfil[g.id] === o}
                        onClick={() => setPerfil((prev) => ({ ...prev, [g.id]: o }))}
                        className={`opt ${optionClass(perfil[g.id] === o)}`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
            ))}

            {status === 'error' && <p role="alert" className="mt-5 text-sm text-coral-deep">No pudimos enviarlo. Probá de nuevo en un momento.</p>}

            <div className="mt-7 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setIndex((i) => i - 1)}
                className={`text-[0.9375rem] font-semibold text-ink/60 hover:text-ink ${index === 0 ? 'invisible' : ''}`}
              >
                ← Atrás
              </button>
              <button
                type="button"
                onClick={next}
                disabled={(step.kind === 'fields' && !contactReady) || status === 'sending'}
                className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'sending' ? 'Enviando…' : isLast ? 'Enviar' : 'Siguiente'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
