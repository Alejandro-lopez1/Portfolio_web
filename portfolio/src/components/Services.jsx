import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Clock,
  Code2,
  Globe,
  LayoutDashboard,
  Lightbulb,
  Sparkles,
  Workflow,
} from 'lucide-react'
import Section from './ui/Section'
import Badge from './ui/Badge'
import PixelButton from './ui/PixelButton'
import Window from './ui/Window'

const services = [
  {
    icon: Globe,
    title: 'Sitios web y landing pages',
    tag: 'Web',
    color: 'brand',
    description:
      'Sitios rápidos, responsive y pensados para convertir visitas en consultas reales.',
    features: [
      'Diseño responsive',
      'SEO técnico',
      'Formularios y WhatsApp',
      'Deploy incluido',
    ],
  },
  {
    icon: LayoutDashboard,
    title: 'Sistemas de gestión a medida',
    tag: 'Software',
    color: 'mint',
    description:
      'PWA y paneles administrativos para controlar inventario, clientes, ventas y procesos internos.',
    features: [
      'Inventario y ventas',
      'Roles y permisos',
      'Reportes operativos',
      'Acceso desde cualquier dispositivo',
    ],
    popular: true,
  },
  {
    icon: BarChart3,
    title: 'Dashboards y análisis de datos',
    tag: 'Data',
    color: 'deep',
    description:
      'Convierto tus datos en tableros claros para decidir con información y no con intuición.',
    features: [
      'KPIs en tiempo real',
      'Limpieza de datos',
      'Reportes automáticos',
      'Visualizaciones claras',
    ],
  },
  {
    icon: Workflow,
    title: 'Automatización de procesos',
    tag: 'Automatización',
    color: 'outline',
    description:
      'Elimino tareas repetitivas conectando planillas, APIs y las herramientas que ya usas.',
    features: [
      'Integración de APIs',
      'Scripts a medida',
      'Alertas automáticas',
      'Ahorro de horas de trabajo',
    ],
  },
  {
    icon: Code2,
    title: 'APIs y backends',
    tag: 'Backend',
    color: 'brand',
    description:
      'Construyo la base técnica de tu producto: APIs seguras, bases de datos y lógica de negocio.',
    features: [
      'Django / FastAPI',
      'PostgreSQL / MySQL',
      'Autenticación',
      'Documentación técnica',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Consultoría y análisis funcional',
    tag: 'Consultoría',
    color: 'mint',
    description:
      'Revisamos tu idea o proceso y definimos el alcance técnico antes de escribir una línea de código.',
    features: [
      'Relevamiento de procesos',
      'Documentación funcional',
      'Priorización de alcance',
      'Acompañamiento',
    ],
  },
]

const steps = [
  {
    number: '01',
    title: 'Descubrimiento',
    description: 'Entiendo tu negocio, el problema y el objetivo real.',
  },
  {
    number: '02',
    title: 'Propuesta',
    description: 'Defino alcance, tiempos y un presupuesto claro.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description: 'Construyo con entregas parciales y feedback continuo.',
  },
  {
    number: '04',
    title: 'Entrega',
    description: 'Deploy, capacitación y soporte post-lanzamiento.',
  },
]

export default function Services({ onRequestQuote }) {
  return (
    <Section
      id="services"
      title="Servicios"
      subtitle="Productos digitales para que tu negocio venda más, ahorre tiempo y tome mejores decisiones."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, i) => {
          const Icon = service.icon

          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="group relative flex flex-col rounded-mac border border-retro-border bg-retro-surface p-5 shadow-apple transition-all duration-200 hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-glow"
            >
              {service.popular && (
                <span className="absolute top-0 right-4 -translate-y-1/2 px-2.5 py-1 text-[9px] font-pixel font-bold uppercase tracking-wider bg-brand-500 text-retro-bg rounded-mac">
                  Más pedido
                </span>
              )}

              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-12 h-12 rounded-mac bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-retro-bg">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <Badge color={service.color}>{service.tag}</Badge>
              </div>

              <h3 className="text-[1.05rem] sm:text-base font-bold text-retro-text font-sans mb-2 leading-snug">
                {service.title}
              </h3>
              <p className="text-sm sm:text-xs text-retro-muted leading-relaxed">
                {service.description}
              </p>

              <ul className="mt-4 mb-5 space-y-2.5 flex-1">
                {service.features.map((feature) => (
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

              <div className="pt-4 border-t border-retro-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] sm:text-[10px] font-pixel uppercase tracking-wider text-retro-muted">
                  Presupuesto a medida
                </span>
                <button
                  type="button"
                  onClick={() => onRequestQuote?.(service.title)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-0 rounded-mac border border-brand-500/20 sm:border-0 text-[13px] sm:text-[11px] font-pixel font-medium text-brand-400 hover:text-brand-300 hover:bg-brand-500/5 transition-colors"
                >
                  Cotizar
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          )
        })}
      </div>

      <div className="mt-16">
        <Window title="proceso_de_trabajo.sh">
          <div className="p-5 sm:p-8">
            <div className="flex items-center gap-2 mb-6 text-brand-400">
              <Sparkles size={14} aria-hidden="true" />
              <span className="font-pixel text-[11px] uppercase tracking-[0.2em]">
                Cómo trabajo
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((step, i) => (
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
              Proyecto en mente
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-retro-text font-pixel">
              Contame qué necesitas y armamos una propuesta.
            </h3>
            <p className="flex items-center gap-2 text-xs text-retro-muted mt-2">
              <Clock size={13} aria-hidden="true" />
              Respuesta estimada: 12 - 24 hs · Sin compromiso
            </p>
          </div>

          <PixelButton
            type="button"
            variant="primary"
            size="md"
            onClick={() => onRequestQuote?.()}
            className="shrink-0 w-full sm:w-auto"
          >
            Solicitar cotización
            <ArrowUpRight size={14} aria-hidden="true" />
          </PixelButton>
        </div>
      </motion.div>
    </Section>
  )
}
