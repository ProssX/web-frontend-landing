import { useCallback, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import CaptureExample from '../components/CaptureExample'
import ContactCapture from '../components/home/ContactCapture'
import Diagnostic from '../components/home/Diagnostic'
import LogoBand from '../components/home/LogoBand'
import { SolutionList, StatusBadge } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { profiles } from '../data/catalog'

function ProcessMapExample() {
  const areas = [
    { name: 'Ventas', processes: ['Presupuestos', 'Alta de clientes'] },
    { name: 'Operaciones', processes: ['Producción', 'Control de calidad'], pending: 'Entregas' },
    { name: 'Administración', processes: ['Facturación', 'Pago a proveedores'] },
  ]
  return (
    <figure className="m-0 rounded-xl border border-ink/10 bg-cream-light p-6 shadow-lg">
      <figcaption className="mb-4 flex justify-between text-[0.8125rem] text-ink/60">
        <span>Mapa de procesos</span>
        <span>Ejemplo ilustrativo</span>
      </figcaption>
      <div className="grid gap-4">
        {areas.map((a) => (
          <div key={a.name}>
            <b className="mb-1.5 block text-[0.8125rem]">{a.name}</b>
            <div className="flex flex-wrap gap-1.5">
              {a.processes.map((p) => (
                <span key={p} className="rounded-sm border border-ink/10 bg-cream px-2.5 py-1 text-[0.8125rem]">{p}</span>
              ))}
              {a.pending && (
                <span className="rounded-sm border border-dashed border-ink/25 px-2.5 py-1 text-[0.8125rem] text-ink/60">{a.pending} · pendiente</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </figure>
  )
}

function ImproveExample() {
  return (
    <figure className="m-0 rounded-xl border border-ink/10 bg-cream-light p-6 opacity-60">
      <figcaption className="mb-4 flex justify-between text-[0.8125rem] text-ink/60">
        <span>Ejecución y métricas</span>
        <span>Próximamente</span>
      </figcaption>
      <div className="flex flex-wrap gap-1.5">
        {['Tareas por rol', 'Tiempos por proceso', 'Mejoras propuestas'].map((t) => (
          <span key={t} className="rounded-sm border border-dashed border-ink/25 px-2.5 py-1 text-[0.8125rem] text-ink/60">{t}</span>
        ))}
      </div>
    </figure>
  )
}

const steps = [
  {
    tag: '01 · Mapear',
    title: 'Primero, el mapa completo.',
    body: 'Arrancamos por tu equipo: quién está, de qué se ocupa cada persona y qué procesos sostienen la empresa.',
    points: ['Personas, roles y áreas', 'Mapa de procesos de la empresa', 'Responsable de cada proceso'],
    visual: <ProcessMapExample />,
  },
  {
    tag: '02 · Documentar',
    title: 'Cada responsable cuenta lo suyo.',
    body: 'Una IA entrevista a cada persona a su ritmo, pregunta lo que falta y deja el manual escrito.',
    points: ['Manual de cada proceso, editable', 'Diagramas con los roles como carriles', 'Sin saber de BPMN'],
    visual: <CaptureExample />,
  },
  {
    tag: '03 · Mejorar',
    title: 'Después, que se cumpla y mejore.',
    body: 'Que cada persona sepa qué hacer en el día a día y que puedas ver cómo se trabaja de verdad.',
    status: 'En desarrollo',
    visual: <ImproveExample />,
  },
]

export default function HomePage() {
  usePageTitle()
  const [diagnostic, setDiagnostic] = useState({ open: false, email: '' })
  const [finalEmail, setFinalEmail] = useState('')
  const openDiagnostic = (email = '') => setDiagnostic({ open: true, email })
  const closeDiagnostic = useCallback(() => setDiagnostic((d) => ({ ...d, open: false })), [])

  const onFinalSubmit = (e: FormEvent) => {
    e.preventDefault()
    openDiagnostic(finalEmail)
  }

  return (
    <div className="bg-cream text-ink">
      {/* 1 · Hero */}
      <section className="pb-14 pt-32 text-center md:pt-40">
        <div className="container">
          <h1 className="heading-page mx-auto max-w-[17ch]">
            Cuando los procesos están claros, <em>el trabajo fluye.</em>
          </h1>
          <p className="lead mx-auto mt-6 max-w-[52ch]">
            Proocess ayuda a las empresas que crecen a ordenar cómo trabajan: quién hace qué, cómo y con qué criterio.
          </p>
          <ContactCapture />
        </div>
      </section>

      {/* 2 · Incubadoras */}
      <LogoBand />

      {/* 3 · Dato */}
      <section className="bg-ink py-20 text-cream md:py-24">
        <div className="container grid items-end gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <p className="font-display text-[clamp(5rem,12vw,9rem)] font-medium leading-[0.85] tracking-[-0.04em] text-coral">12 %</p>
          <div>
            <p className="max-w-[24ch] font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em]">
              de los empleados cree que su empresa hace un gran trabajo al incorporar personas nuevas.
            </p>
            <p className="mt-5 text-xs text-cream/60">Fuente: Gallup, Creating an Exceptional Onboarding Journey for Your New Employees, 2019.</p>
          </div>
        </div>
      </section>

      {/* 4 · Qué hacemos */}
      <section className="py-20 md:py-24">
        <div className="container">
          <span className="label">Gestión de procesos</span>
          <h2 className="heading-section mt-3 max-w-[22ch]">Ordenamos cómo trabaja tu empresa, <em>proceso por proceso.</em></h2>
          <div className="mt-10">
            {steps.map((s) => (
              <div key={s.tag} className="grid items-center gap-8 border-t border-ink/10 py-12 lg:grid-cols-2 lg:gap-14">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.08em] text-coral">{s.tag}</span>
                  <h3 className="mb-3.5 mt-2.5 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-[1.12] tracking-[-0.02em]">{s.title}</h3>
                  <p className="max-w-[52ch] text-ink/70">{s.body}</p>
                  {s.points && (
                    <ul className="mt-4 grid gap-2">
                      {s.points.map((p) => <li key={p}>✓ {p}</li>)}
                    </ul>
                  )}
                  {s.status && <div className="mt-4"><StatusBadge available={false}>{s.status}</StatusBadge></div>}
                </div>
                {s.visual}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-ink/10 bg-cream-light p-6">
            <span className="font-display text-xl font-medium">¿Por dónde empezaría tu empresa?</span>
            <button type="button" className="btn btn-primary" onClick={() => openDiagnostic()}>Diagnóstico gratis</button>
          </div>
        </div>
      </section>

      {/* 5 · Soluciones */}
      <section id="soluciones" className="scroll-mt-24 border-t border-ink/10 bg-cream-light py-20 md:py-24">
        <div className="container">
          <span className="label">Soluciones</span>
          <h2 className="heading-section mb-9 mt-3">Empezá por <em>lo que necesitás hoy.</em></h2>
          <SolutionList />
        </div>
      </section>

      {/* 6 · Para quién */}
      <section className="border-t border-ink/10 py-20 md:py-24">
        <div className="container">
          <span className="label">Para quién</span>
          <h2 className="heading-section mt-3">Para quien lo vive <em>y para quien lo resuelve.</em></h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {profiles.map((p) => (
              <Link
                key={p.id}
                to={`/para-quien/${p.id}`}
                className="rounded-lg border border-ink/10 bg-cream-light p-6 text-ink no-underline transition-shadow hover:shadow-md"
              >
                <h3 className="mb-2 font-display text-xl font-medium">{p.name}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink/70">{p.summary}</p>
                <span className="mt-4 block text-[0.9375rem] font-semibold">Ver cómo →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Diagnóstico gratis */}
      <section id="diagnostico" className="scroll-mt-16 bg-ink py-20 text-cream md:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <span className="label !text-cream/60">Diagnóstico gratis</span>
            <h2 className="heading-section mt-3">Empezá por saber <em>dónde estás.</em></h2>
            <p className="lead mt-4 !text-cream/70">
              Contanos de tu empresa en unas pocas preguntas y te contactamos para una charla de diagnóstico, sin costo.
            </p>
            <ul className="mt-6 grid gap-2.5 text-cream/90">
              {['Cómo trabaja hoy tu empresa y qué depende de pocas personas', 'Qué procesos conviene ordenar primero', 'Cómo seguir, con Proocess o por tu cuenta'].map((t) => (
                <li key={t}><span className="text-coral">→</span> {t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-cream/10 bg-ink-soft p-6 sm:p-8">
            <h3 className="font-display text-2xl font-medium">Hacé el diagnóstico</h3>
            <p className="mb-5 mt-2 text-[0.9375rem] text-cream/70">6 preguntas. Después te escribimos para coordinar la charla.</p>
            <form onSubmit={onFinalSubmit} className="flex flex-col gap-2 rounded-md border border-cream/15 bg-cream/5 p-1.5 sm:flex-row">
              <label htmlFor="diagnostic-email" className="sr-only">Tu mail</label>
              <input
                id="diagnostic-email"
                type="email"
                autoComplete="email"
                placeholder="tu@empresa.com"
                value={finalEmail}
                onChange={(e) => setFinalEmail(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-cream outline-none placeholder:text-cream/45 sm:py-0"
              />
              <button type="submit" className="btn btn-primary">Empezar</button>
            </form>
            <p className="mt-3.5 flex flex-wrap gap-4 text-[0.8125rem] text-cream/60">
              <span>Gratis</span><span>Sin compromiso</span>
            </p>
          </div>
        </div>
      </section>

      {diagnostic.open && <Diagnostic initialEmail={diagnostic.email} onClose={closeDiagnostic} />}
    </div>
  )
}
