import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE = 'service_hcy9th2'
const EMAILJS_TEMPLATE = 'template_neft65k'
const EMAILJS_PUBLIC = '5cE5lxTocUFz_Xaqq'

export type Lead = {
  source: 'Inicio' | 'Diagnóstico'
  email: string
  name?: string
  company?: string
  teamSize?: string
  // Resumen legible de todas las respuestas. La plantilla de EmailJS tiene que mostrar {{message}}.
  message?: string
}

// Avisa a Proocess de un contacto nuevo. A quien completa no le llega ningún mail.
export function sendLead(lead: Lead) {
  return emailjs.send(
    EMAILJS_SERVICE,
    EMAILJS_TEMPLATE,
    {
      from_name: lead.name || `Contacto desde ${lead.source}`,
      from_email: lead.email,
      company: lead.company ?? '',
      team_size: lead.teamSize ?? '',
      source: lead.source,
      message: lead.message ?? '',
    },
    EMAILJS_PUBLIC,
  )
}
