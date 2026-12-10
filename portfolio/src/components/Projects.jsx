import { motion } from 'framer-motion'
import Section from './ui/Section'
import Badge from './ui/Badge'
import PixelButton from './ui/PixelButton'
import Window from './ui/Window'

// Nota (para el autor): se destaca "Navaja" por estar terminado y tener demo estable.
// Si preferís destacar otro proyecto, cambiá `featured: true` al proyecto elegido.
const projects = [
  {
    title: 'Popé: Tienda de productos de limpieza',
    description:
      'E-commerce MVP para un comercio independiente de productos de limpieza sin local físico, con catálogo público y panel administrativo mobile-first.',
    problem:
      'Objetivo: digitalizar el catálogo y la gestión de productos/pedidos para vender y administrar sin depender de un local físico.',
    role: 'Desarrollo fullstack (frontend, backend y modelo de datos).',
    status: 'En producción',
    stack: ['Django', 'Django REST Framework', 'React', 'TypeScript', 'PostgreSQL'],
    github: 'https://github.com/Alejandro-lopez1/tienda-pope',
    demo: 'https://tienda-pope.netlify.app',
    icon: '🏡',
    featured: true,
  },
  {
    title: '¿Qué Cocino?',
    description:
      'Aplicación web que sugiere recetas según ingredientes disponibles, con filtros por tipo de comida, dificultad y tiempo de preparación.',
    problem:
      'Objetivo: resolver la decisión diaria de qué cocinar aprovechando ingredientes disponibles y preferencias del usuario.',
    role: 'Desarrollo frontend e integración con base de datos.',
    status: 'En producción',
    stack: ['React', 'Vite', 'TypeScript', 'Supabase'],
    github: 'https://github.com/Alejandro-lopez1/que-cocino',
    demo: 'https://que-cocino.pages.dev',
    icon: '🍳',
    featured: true,
  },
  {
    title: 'πKtogramas',
    description:
      'Catálogo online de recursos educativos y pedagógicos para niños con TEA, padres, docentes y terapeutas. Permite filtrar por tipo de recurso, edad y habilidades a desarrollar.',
    problem:
      'Objetivo: centralizar y facilitar el acceso a recursos educativos para niños con TEA, optimizando la búsqueda según necesidades específicas.',
    role: 'Desarrollo fullstack, diseño de UI y deploy.',
    status: 'En producción',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    github: 'https://github.com/Alejandro-lopez1/-ktogramas',
    icon: '🧩',
    demo: 'https://piktogramas.netlify.app',
    featured: true,
  },
  {
    title: 'Navaja',
    description:
      'Sistema mobile-first para administrar agenda, caja y comisiones de una barbería. Permite gestionar turnos, registrar descuentos y medios de pago, y consultar reportes (no procesa pagos).',
    problem:
      'Objetivo: centralizar la operación diaria de la barbería (turnos y caja) en una sola herramienta simple de usar.',
    role: 'Desarrollo fullstack, diseño de UI y deploy.',
    status: 'En producción',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Google Sheets API'],
    github: 'https://github.com/Alejandro-lopez1/navaja-barberia',
    icon: '💈',
    featured: false,
  },
  {
    title: 'Backoffice Académico',
    description:
      'Sistema de gestión universitaria con CRUD de estudiantes, cursos e inscripciones, reportes académicos y autenticación por roles.',
    problem:
      'Objetivo: centralizar la administración académica en un sistema con roles y trazabilidad de la información.',
    role: 'Desarrollo backend en proyecto grupal (módulos CRUD y lógica de negocio).',
    status: 'En desarrollo',
    stack: ['Java', 'Spring Boot', 'MySQL', 'Maven'],
    github: 'https://github.com/Alejandro-lopez1/Backoffice',
    icon: '🎓',
    featured: false,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const statusStyles = {
  'En producción': 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  Demo: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
  'En desarrollo': 'bg-amber-500/10 text-amber-300 border-amber-500/30',
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Proyectos"
      subtitle="Casos reales que muestran cómo analizo problemas, defino soluciones y las implemento de punta a punta."
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-6"
      >
        {projects.map((project) => (
          <motion.article
            key={project.title}
            variants={cardVariants}
            className={`relative min-w-0 ${project.featured ? 'md:col-span-2' : ''}`}
          >
            <Window title={`${project.title}.app`} className="min-w-0">
              <div className="p-5 sm:p-6 min-w-0">
                {project.featured && (
                  <div className="mb-4">
                    <span className="inline-flex px-2.5 py-1 text-[10px] font-pixel font-bold bg-brand-500 text-retro-bg rounded-mac">
                      PROYECTO DESTACADO
                    </span>
                  </div>
                )}

                <div className="flex items-start gap-3 sm:gap-4 mb-4 min-w-0">
                  <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-mac bg-brand-50/30 border border-brand-200/30 flex items-center justify-center text-xl sm:text-2xl">
                    {project.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5 min-w-0">
                      <h3 className="min-w-0 text-lg sm:text-lg font-bold text-retro-text font-pixel leading-tight break-words">
                        {project.title}
                      </h3>
                      <span
                        className={`shrink-0 px-2.5 py-1 text-[10px] font-pixel font-medium border rounded-mac ${statusStyles[project.status] || 'bg-white/5 text-retro-muted border-retro-border'}`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[13px] text-retro-muted leading-relaxed break-words">
                      {project.description}
                    </p>
                  </div>
                </div>

                <dl className="space-y-3 mb-5 text-sm sm:text-xs">
                  <div className="flex flex-col sm:flex-row sm:gap-2 gap-1 min-w-0">
                    <dt className="shrink-0 font-pixel text-[11px] sm:text-[10px] uppercase tracking-wider text-brand-400">
                      Problema
                    </dt>
                    <dd className="min-w-0 text-retro-muted leading-relaxed break-words">
                      {project.problem}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-2 gap-1 min-w-0">
                    <dt className="shrink-0 font-pixel text-[11px] sm:text-[10px] uppercase tracking-wider text-brand-400">
                      Mi rol
                    </dt>
                    <dd className="min-w-0 text-retro-muted leading-relaxed break-words">
                      {project.role}
                    </dd>
                  </div>
                </dl>

                <div className="mb-5">
                  <p className="text-[11px] sm:text-[10px] font-pixel uppercase tracking-wider text-retro-muted mb-2">
                    Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech} color="gray">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                  <PixelButton
                    href={project.github}
                    variant="secondary"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="currentColor"
                      className="w-3.5 h-3.5"
                    >
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    GitHub
                  </PixelButton>
                  {project.demo ? (
                    <PixelButton
                      href={project.demo}
                      variant="primary"
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="w-3.5 h-3.5"
                      >
                        <path d="M4 12L12 4M12 4H6M12 4v6" />
                      </svg>
                      Ver demo
                    </PixelButton>
                  ) : (
                    <span className="inline-flex items-center px-3 py-2 text-[11px] font-pixel font-medium bg-retro-surface/50 text-retro-muted border border-retro-border rounded-mac leading-relaxed">
                      Demo no disponible
                    </span>
                  )
                  }
                </div>
              </div>
            </Window>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
