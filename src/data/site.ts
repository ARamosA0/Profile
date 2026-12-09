/** Altura del menú fijo (--nav-h) para que los anclajes no queden tapados */
export const NAV_OFFSET = 64

const whatsappNumber = '51991356969'

/** Enlace de WhatsApp con un mensaje ya escrito */
export function whatsappLink(message = 'Hola Aldo, quiero consultar sobre un proyecto.') {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const site = {
  name: 'Aldo.DEV',
  person: 'Aldo Ramos',
  role: 'Desarrollador Full Stack',
  specialty: 'Especialista en Backend',
  pitch: 'Creo APIs y aplicaciones web rápidas, seguras y escalables. Código limpio, comunicación clara y entregas a tiempo.',
  description:
    'Desarrollador Full Stack | Especialista en Backend. Creo APIs y aplicaciones web rápidas, seguras y escalables. Código limpio, comunicación clara y entregas a tiempo.',
  city: 'Arequipa, Perú',
  responseTime: 'Respondo en menos de 24 horas',
  email: 'aldoramosaro@gmail.com',
  phone: '+51 991 356 969',
  whatsapp: whatsappLink(),
  github: 'https://github.com/ARamosA0',
  linkedin: 'https://www.linkedin.com/in/aldo-dylan-ramos-aro-0b7369216/',
}

/** Trayectoria: solo los datos que Aldo confirmó. */
export const experience = {
  years: 2,
  roles: [
    { title: 'Desarrollador Full Stack', text: 'Interfaces y backend del mismo producto, de la base de datos a la pantalla.' },
    { title: 'Desarrollador Backend', text: 'APIs, lógica de negocio, bases de datos e integraciones.' },
    { title: 'DevOps', text: 'Contenedores, pipelines de despliegue e infraestructura en la nube.' },
  ],
  stack: [
    { group: 'Backend', items: ['.NET', 'Java', 'Go', 'Python'] },
    { group: 'Frontend', items: ['React', 'Vue', 'Astro'] },
    { group: 'DevOps y nube', items: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'GitHub Actions', 'Jenkins'] },
  ],
}

export const sections = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'contacto', label: 'Contacto' },
] as const

export type SectionId = (typeof sections)[number]['id'] | 'inicio'
