/** Altura del menú fijo (--nav-h) para que los anclajes no queden tapados */
export const NAV_OFFSET = 64

const whatsappNumber = '51991356969'

export const site = {
  name: 'TIKA Digital',
  city: 'Arequipa, Perú',
  email: 'aldoramosaro@gmail.com',
  phone: '+51 991 356 969',
  whatsapp: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quiero consultar sobre un proyecto')}`,
}

export const sections = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
] as const

export type SectionId = (typeof sections)[number]['id'] | 'inicio'
