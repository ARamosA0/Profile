import ghg1 from '../assets/projects/ghg-1.webp'
import ghg1Sm from '../assets/projects/ghg-1-sm.webp'
import ghg2 from '../assets/projects/ghg-2.webp'
import ghg3 from '../assets/projects/ghg-3.webp'
// Portada recortada al hero: la captura original incluía el borde de la sección siguiente
import gemma1 from '../assets/projects/gemma-cover.webp'
import gemma1Sm from '../assets/projects/gemma-cover-sm.webp'
import gemma2 from '../assets/projects/gemma-2.webp'
import gemma3 from '../assets/projects/gemma-3.webp'
import terr1 from '../assets/projects/territorial-1.webp'
import terr1Sm from '../assets/projects/territorial-1-sm.webp'
import terr2 from '../assets/projects/territorial-2.webp'
import terr3 from '../assets/projects/territorial-3.webp'
import terr4 from '../assets/projects/territorial-4.webp'
import dga1 from '../assets/projects/dga-1.webp'
import dga1Sm from '../assets/projects/dga-1-sm.webp'
import transport1 from '../assets/projects/transport-1.webp'
import transport1Sm from '../assets/projects/transport-1-sm.webp'
import transport2 from '../assets/projects/transport-2.webp'
import transport3 from '../assets/projects/transport-3.webp'
import tradevault1 from '../assets/projects/tradevault-1.webp'
import tradevault1Sm from '../assets/projects/tradevault-1-sm.webp'
import tradevault2 from '../assets/projects/tradevault-2.webp'
import tradevault3 from '../assets/projects/tradevault-3.webp'
import nimbra1 from '../assets/projects/nimbra-1.webp'
import nimbra1Sm from '../assets/projects/nimbra-1-sm.webp'
import nimbra2 from '../assets/projects/nimbra-2.webp'
import nimbra3 from '../assets/projects/nimbra-3.webp'
import nimbra4 from '../assets/projects/nimbra-4.webp'

export type ProjectType = 'Sitio web' | 'Aplicación web'

export interface Project {
  slug: string
  title: string
  tipo: ProjectType
  /** Captura principal a 1920 px */
  hero: string
  /** Misma captura a 960 px, para tarjetas y el carrusel */
  thumb: string
  /** Proporción real de la captura principal, si no es 16:9 */
  heroRatio?: string
  gallery: string[]
  shortDescription: string
  longDescription: string
  role: string
  technologies: string[]
  external?: string
}

export const projects: Project[] = [
  {
    slug: 'ghg-landing',
    title: 'GHG',
    tipo: 'Sitio web',
    hero: ghg1,
    thumb: ghg1Sm,
    gallery: [ghg1, ghg2, ghg3],
    shortDescription: 'Landing corporativa enfocada en conversión.',
    longDescription:
      'Diseñé y desarrollé una landing enfocada en conversión, con optimización de rendimiento, animaciones sutiles y un flujo claro para captar clientes potenciales.',
    role: 'Diseño y desarrollo full stack',
    technologies: ['Astro', 'Tailwind', 'Strapi'],
    external: 'https://ghg.com.pe/',
  },
  {
    slug: 'transport-erp',
    title: 'TransPort ERP',
    tipo: 'Aplicación web',
    hero: transport1,
    thumb: transport1Sm,
    heroRatio: '1440 / 903',
    gallery: [transport1, transport2, transport3],
    shortDescription: 'Venta de pasajes y control de caja para transporte interprovincial.',
    longDescription:
      'Plataforma multiempresa para transporte interprovincial: venta de cupos por salida, caja por punto de venta con cierres X y Z en PDF, reportes por día operativo y accesos por rol para trabajadores, propietarios y administradores.',
    role: 'Producto, diseño y desarrollo full stack',
    technologies: ['React', 'TypeScript', 'Go', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'gemma-landing',
    title: 'Gemma',
    tipo: 'Sitio web',
    hero: gemma1,
    thumb: gemma1Sm,
    heroRatio: '16 / 10',
    gallery: [gemma1, gemma2, gemma3],
    shortDescription: 'Landing comercial con narrativa visual de producto.',
    longDescription:
      'Proyecto centrado en la narrativa visual y la presentación del producto, con secciones de beneficios, zonas comerciales y llamadas a la acción para cotizar.',
    role: 'Diseño UI, frontend y backend',
    technologies: ['React', 'Next.js', 'Tailwind', 'Node.js', 'Django', 'Flask'],
    external: 'https://gemmaperu.com/',
  },
  {
    slug: 'tradevault',
    title: 'TradeVault',
    tipo: 'Aplicación web',
    hero: tradevault1,
    thumb: tradevault1Sm,
    gallery: [tradevault1, tradevault2, tradevault3],
    shortDescription: 'Diario de trading con importación de operaciones y analíticas.',
    longDescription:
      'Aplicación para registrar operaciones, cerrarlas total o parcialmente, importar el historial de SimpleFX y Bitget, analizar resultados por cuenta y recibir alertas de precio en tiempo real.',
    role: 'Diseño y desarrollo full stack',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'ECharts'],
  },
  {
    slug: 'territorial-landing',
    title: 'Territorial',
    tipo: 'Sitio web',
    hero: terr1,
    thumb: terr1Sm,
    gallery: [terr1, terr2, terr3, terr4],
    shortDescription: 'Sitio inmobiliario con búsqueda de propiedades.',
    longDescription:
      'Sitio con buscador de propiedades, mapas embebidos y materiales descargables, optimizado para accesibilidad y velocidad.',
    role: 'Frontend e integración',
    technologies: ['Astro', 'Tailwind', 'Strapi'],
    external: 'https://territorialinmobiliaria.com/',
  },
  {
    slug: 'dga-app',
    title: 'DGA',
    tipo: 'Aplicación web',
    hero: dga1,
    thumb: dga1Sm,
    gallery: [dga1],
    shortDescription: 'Plataforma de cursos y gestión interna.',
    longDescription:
      'Aplicación web para administrar procesos internos, con interfaces de datos, filtros avanzados y acceso por roles.',
    role: 'Arquitectura y frontend',
    technologies: ['React', 'REST APIs', 'Node.js', 'Express'],
    external: 'https://consultoresdga.com/',
  },
  {
    slug: 'nimbra-landing',
    title: 'NIMBRA',
    tipo: 'Sitio web',
    hero: nimbra1,
    thumb: nimbra1Sm,
    gallery: [nimbra1, nimbra2, nimbra3, nimbra4],
    shortDescription: 'Landing del CRM de WhatsApp para negocios de barrio.',
    longDescription:
      'Landing pública de NIMBRA, un CRM que conecta el WhatsApp Business de bodegas, zapaterías y tiendas pequeñas del Perú con sus clientes y ventas. Presenta los servicios, los planes con precios en soles leídos del mismo catálogo que usa la app, preguntas frecuentes, contacto por WhatsApp y páginas legales. Se genera como HTML estático, sin JavaScript en el navegador, para cargar rápido y posicionarse bien en buscadores.',
    role: 'Producto, diseño y desarrollo frontend',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Vite', 'Nginx'],
  },
]

export const projectTypes: ProjectType[] = ['Sitio web', 'Aplicación web']

export function findProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

/** Dominio legible del enlace externo, p. ej. "ghg.com.pe" */
export function displayHost(project: Project) {
  if (!project.external) return null
  return new URL(project.external).hostname.replace(/^www\./, '')
}
