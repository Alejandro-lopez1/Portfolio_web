import { motion } from 'framer-motion'
import Window from './ui/Window'
import Section from './ui/Section'

const timelineData = [
  {
    year: '2025 - Actualidad',
    type: 'Formación',
    title: 'Tecnicatura Superior en Programación y Análisis de Sistemas',
    company: 'ITEC N°1',
    description:
      'Formación en análisis de sistemas, bases de datos, ingeniería de software y metodologías ágiles.',
    evidence:
      'Evidencia: [COMPLETAR: materias/proyectos académicos relevantes o estado de avance].',
  },
  {
    year: '2022 - Actualidad',
    type: 'Freelance',
    title: 'Desarrollador Fullstack',
    company: 'Proyectos propios y para clientes',
    description:
      'Desarrollo de aplicaciones web con React, Django/FastAPI y PostgreSQL, desde el relevamiento hasta el deploy.',
    evidence:
      'Evidencia: [COMPLETAR: cantidad de proyectos / tipo de entregas / link a caso destacado].',
  },
  {
    year: '2024 - Actualidad',
    type: 'En paralelo',
    title: 'Análisis de datos',
    company: 'Proyectos y formación',
    description:
      'Análisis y visualización de datos con Python, SQL y herramientas de reporte para apoyar decisiones.',
    evidence:
      'Evidencia: [COMPLETAR: dashboards/reportes realizados o problema resuelto con datos].',
  },
  {
    year: '2024 - Actualidad',
    type: 'Proyecto propio',
    title: 'Emprendedor / gestión de operaciones',
    company: 'Negocios propios',
    description:
      'Gestión de operaciones comerciales (inventario, proveedores, atención al cliente) en emprendimientos propios.',
    evidence:
      'Evidencia: [COMPLETAR: qué procesos gestionaste o qué mejoraste concretamente].',
  },
]

const typeStyles = {
  Freelance: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  'Proyecto propio': 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  Formación: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
  'En paralelo': 'bg-amber-500/10 text-amber-300 border-amber-500/30',
}

export default function TimelineSection() {
  return (
    <Section
      id="timeline"
      title="Trayectoria"
      subtitle="Experiencia y formación relevantes para el rol de desarrollo fullstack."
    >
      <Window title="career_history.log">
        <div className="p-5 sm:p-8">
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-brand-500/30 sm:-translate-x-px" />

            {timelineData.map((item, i) => (
              <motion.div
                key={`${item.title}-${item.year}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className={`relative flex items-start gap-6 mb-8 last:mb-0 ${
                  i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                <div className="hidden sm:block sm:w-1/2" />

                <div className="absolute left-4 sm:left-1/2 w-3 h-3 bg-brand-500 border-2 border-retro-surface rounded-full -translate-x-1.5 z-10 shadow-apple mt-1.5" />

                <div className="pl-10 sm:pl-0 sm:w-1/2">
                  <div className="bg-retro-bg rounded-mac border border-retro-border p-4 sm:p-5 hover:shadow-apple transition-shadow duration-200">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[11px] sm:text-[10px] font-pixel font-medium text-brand-400">
                        {item.year}
                      </span>
                      <span
                        className={`px-2 py-1 text-[10px] sm:text-[9px] font-pixel font-medium border rounded-mac ${typeStyles[item.type] || 'border-retro-border text-retro-muted'}`}
                      >
                        {item.type}
                      </span>
                    </div>
                    <h3 className="text-[15px] sm:text-sm font-semibold text-retro-text mb-1 font-sans leading-snug">
                      {item.title}
                    </h3>
                    {item.company && (
                      <p className="text-sm sm:text-xs text-brand-400 font-medium mb-2 font-sans">
                        {item.company}
                      </p>
                    )}
                    <p className="text-sm sm:text-xs text-retro-muted leading-relaxed font-sans">
                      {item.description}
                    </p>
                    <p className="text-[13px] sm:text-[11px] text-retro-muted/90 leading-relaxed font-sans mt-3 border-t border-retro-border/60 pt-3">
                      {item.evidence}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Window>
    </Section>
  )
}
