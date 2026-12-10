import { motion } from 'framer-motion'
import {
  BarChart3,
  Check,
  Code2,
  LayoutDashboard,
  Lightbulb,
  Workflow,
} from 'lucide-react'
import Section from './ui/Section'
import Badge from './ui/Badge'
import PixelButton from './ui/PixelButton'
import Window from './ui/Window'

const areas = [
  {
    icon: Code2,
    title: 'Desarrollo fullstack',
    tag: 'Desarrollo',
    color: 'brand',
    description:
      'Construyo aplicaciones web end-to-end, desde la interfaz hasta la API y la base de datos.',
    features: [
      'Frontend con React y TypeScript',
      'APIs con Django / FastAPI',
      'Modelado y consultas en PostgreSQL',
      'Deploy y mantenimiento de aplicaciones',
    ],
  },
  {
    icon: LayoutDashboard,
    title: 'Análisis funcional y de sistemas',
    tag: 'Análisis',
    color: 'mint',
    description:
      'Traduzco necesidades del negocio en requerimientos claros y soluciones técnicas viables.',
    features: [
      'Relevamiento de procesos y requisitos',
      'Documentación funcional',
      'Priorización de alcance',
      'Puente entre negocio y desarrollo',
    ],
    highlight: true,
  },
  {
    icon: BarChart3,
    title: 'Datos y reportes',
    tag: 'Datos',
    color: 'deep',
    description:
      'Uso datos para dar visibilidad a la operación y apoyar decisiones con información confiable.',
    features: [
      'Consultas SQL y limpieza de datos',
      'Reportes y métricas operativas',
      'Visualizaciones claras',
      'Automatización de reportes',
    ],
  },
  {
    icon: Workflow,
    title: 'Mejora de procesos',
    tag: 'Procesos',
    color: 'outline',
    description:
      'Identifico tareas repetitivas y propongo soluciones simples que ahorran tiempo al equipo.',
    features: [
      'Integración entre herramientas y APIs',
      'Automatización de tareas manuales',
      'Documentación de flujos',
      'Enfoque en eficiencia operativa',
    ],
  },
]

const workStyle = [
  {
    number: '01',
    title: 'Entender el contexto',
    description: 'Analizo el problema, los usuarios y el objetivo antes de proponer una solución.',
  },
  {
    number: '02',
    title: 'Definir con claridad',
    description: 'Aterrizo requisitos, alcance y criterios para que el equipo tenga una dirección común.',
  },
  {
    number: '03',
    title: 'Construir y validar',
    description: 'Desarrollo en iteraciones, con feedback temprano y foco en calidad.',
  },
  {
    number: '04',
    title: 'Documentar y mejorar',
    description: 'Dejo la solución mantenible, documentada y lista para evolucionar.',
  },
]

export default function Services() {
  return (
    <Section
      id="aportes"
      title="Cómo puedo aportar"
      subtitle="Combino análisis de sistemas y desarrollo fullstack para ayudar a los equipos a construir soluciones claras, útiles y mantenibles."
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {areas.map((area, i) => {
          const Icon = area.icon

          return (
            <motion.article
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group relative flex flex-col rounded-mac border border-retro-border bg-retro-surface p-5 shadow-apple transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-glow"
            >
              {area.highlight && (
                <span className="absolute top-0 right-4 -translate-y-1/2 px-2.5 py-1 text-[9px] font-pixel font-bold uppercase tracking-wider bg-brand-500 text-retro-bg rounded-mac">
                  Perfil híbrido
                </span>
              )}

              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-12 h-12 rounded-mac bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-retro-bg">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <Badge color={area.color}>{area.tag}</Badge>
              </div>

              <h3 className="text-[1.05rem] sm:text-base font-bold text-retro-text font-sans mb-2 leading-snug">
                {area.title}
              </h3>
              <p className="text-sm sm:text-xs text-retro-muted leading-relaxed">
                {area.description}
              </p>

              <ul className="mt-4 space-y-2.5 flex-1">
                {area.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-[13px] sm:text-[11px] text-retro-muted leading-relaxed"
                  >
                    <Check
                      size={14}
                      className="text-brand-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>

      <div className="mt-16">
        <Window title="forma_de_trabajo.md">
          <div className="p-5 sm:p-8">
            <div className="flex items-center gap-2 mb-6 text-brand-400">
              <Lightbulb size={14} aria-hidden="true" />
              <span className="font-pixel text-[11px] uppercase tracking-[0.2em]">
                Cómo trabajo
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {workStyle.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="relative p-4 rounded-mac border border-retro-border bg-retro-bg"
                >
                  <span className="font-pixel text-2xl font-bold text-brand-500/40 block mb-2">
                    {step.number}
                  </span>
                  <h3 className="text-sm font-semibold text-retro-text font-sans mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-retro-muted leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <p className="mt-6 pt-4 border-t border-retro-border text-[11px] sm:text-xs text-retro-muted leading-relaxed">
              <span className="font-pixel text-brand-400">IA como apoyo:</span>{' '}
              uso herramientas de IA para borradores de documentación, exploración de
              alternativas y tareas repetitivas de implementación, con revisión técnica
              y validación propia antes de integrar cambios.
            </p>
          </div>
        </Window>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative mt-8 overflow-hidden rounded-mac border border-brand-500/30 bg-brand-500/[0.06] p-6 sm:p-8"
      >
        <div
          className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-500/10 blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-brand-400 mb-2">
              Oportunidades laborales
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-retro-text font-pixel">
              ¿Buscás un perfil que combine análisis y desarrollo?
            </h3>
            <p className="text-xs text-retro-muted mt-2 leading-relaxed">
              Estoy abierto a roles como analista de sistemas, desarrollador fullstack o posiciones híbridas.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <PixelButton href="#contact" variant="primary" size="md" className="w-full sm:w-auto">
              Hablemos
            </PixelButton>
          </div>
        </div>
      </motion.div>
    </Section>
  )
}
