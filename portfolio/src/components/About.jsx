import { motion } from 'framer-motion'
import Window from './ui/Window'
import Section from './ui/Section'
import PixelButton from './ui/PixelButton'

const highlights = [
  {
    icon: '💻',
    title: 'Desarrollo fullstack',
    description:
      'Aplicaciones web con React, Django/FastAPI y PostgreSQL, desde el modelo de datos hasta el deploy.',
  },
  {
    icon: '📊',
    title: 'Datos aplicados al negocio',
    description:
      'SQL, Python y visualización para transformar datos en reportes y decisiones accionables.',
  },
  {
    icon: '🧩',
    title: 'Visión de producto y operación',
    description:
      'Experiencia en negocios reales (atención, inventario, proveedores), útil para entender requisitos y priorizar lo que aporta valor.',
  },
]

const facts = [
  { label: 'Disponibilidad', value: 'Full-time' },
  { label: 'Modalidad', value: 'Remoto - Híbrido' },
  { label: 'Ubicación', value: 'Posadas, Misiones, Argentina' },
]

export default function About() {
  return (
    <Section
      id="about"
      title="Sobre mí"
      subtitle="Desarrollador fullstack y analista de sistemas: construyo productos web que resuelven problemas concretos de operación y gestión."
    >
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <Window title="about_me.txt">
            <div className="p-5 sm:p-6 space-y-4">
              <p className="text-[15px] sm:text-sm text-retro-text leading-relaxed">
                Soy Alejandro López, desarrollador fullstack y estudiante de la
                Tecnicatura Superior en Programación y Análisis de Sistemas. Me
                interesa participar en equipos donde pueda aportar tanto en la
                comprensión del problema como en la construcción de la solución.
              </p>
              <p className="text-[15px] sm:text-sm text-retro-muted leading-relaxed">
                Trabajo con React/TypeScript en frontend y Django/FastAPI +
                PostgreSQL en backend. También aplico análisis de datos (Python,
                SQL) cuando el proyecto necesita métricas o reportes para tomar
                decisiones, conectando la mirada técnica con la necesidad del negocio.
              </p>
              <p className="text-[15px] sm:text-sm text-retro-muted leading-relaxed">
                Incorporo herramientas de IA en mi flujo de trabajo para acelerar
                documentación técnica, prototipado y tareas repetitivas de código,
                usando las sugerencias como apoyo y validando siempre las decisiones,
                la implementación y el comportamiento final de la solución.
              </p>

              <div className="pt-3 border-t border-retro-border space-y-2.5">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col sm:flex-row sm:gap-2 gap-0.5 text-sm sm:text-xs">
                    <span className="font-pixel text-[11px] sm:text-[10px] uppercase tracking-wider text-brand-400 shrink-0">
                      {fact.label}:
                    </span>
                    <span className="text-retro-muted leading-relaxed">{fact.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-3">
                <PixelButton
                  href="/Alejandro Lopez - Analista tecnico funcional.pdf"
                  variant="secondary"
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  Descargar CV
                </PixelButton>
                <span className="text-[11px] text-retro-muted">
                  (PDF)
                </span>
              </div>
            </div>
          </Window>
        </motion.div>

        <div className="space-y-3 sm:space-y-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 p-4 sm:p-5 bg-retro-surface rounded-mac border border-retro-border shadow-apple hover:shadow-apple-lg transition-shadow duration-200"
            >
              <div className="shrink-0 w-11 h-11 rounded-mac bg-brand-50/30 flex items-center justify-center text-xl">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] sm:text-sm font-semibold text-retro-text mb-1 font-sans">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-xs text-retro-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="p-4 sm:p-5 bg-brand-500/[0.06] rounded-mac border border-brand-500/20"
          >
            <p className="text-[11px] font-pixel uppercase tracking-wider text-brand-400 mb-3">
              Pruebas concretas
            </p>
            <ul className="space-y-2 text-sm sm:text-xs text-retro-muted">
              <li className="flex gap-2">
                <span className="text-brand-400 shrink-0 mt-0.5">•</span>
                <span className="leading-relaxed">3 proyectos web entregados / en producción</span>
              </li>
              <li className="flex gap-2">
                <span className="text-brand-400 shrink-0 mt-0.5">•</span>
                <span className="leading-relaxed">Problemas de gestión de inventario resueltos, optimización de procesos, mejora en la experiencia del usuario.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-brand-400 shrink-0 mt-0.5">•</span>
                <span className="leading-relaxed">Resultado medible: aumento del 10% de clientes gracias a la implementación de un carrito de compras.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
