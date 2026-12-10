import { motion } from 'framer-motion'
import Window from './ui/Window'
import PixelButton from './ui/PixelButton'

const tags = ['React', 'TypeScript', 'Django', 'Python', 'PostgreSQL', 'SQL']

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center px-4 sm:px-6 pt-24 pb-10 sm:pt-28 sm:pb-16 lg:min-h-screen overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-4xl mx-auto min-w-0"
      >
        <Window title="Desarrollador Fullstack &amp; Analista de Sistemas" className="overflow-visible">
          <div className="p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="w-full md:w-auto shrink-0"
              >
                <div className="mx-auto w-full max-w-[280px] sm:max-w-[320px] md:w-52 md:max-w-none aspect-[4/5] rounded-mac border-2 border-brand-200/70 overflow-hidden shadow-apple-lg bg-retro-bg">
                  <img
                    src="/foto-perfil.png"
                    alt="Foto de perfil de Alejandro Lopez"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </motion.div>

              <div className="flex-1 min-w-0 w-full text-left">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-pixel uppercase tracking-[0.16em] text-brand-300 mb-3"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-400 shadow-[0_0_0_4px_rgba(61,220,151,0.12)]" aria-hidden="true" />
                  Abierto a oportunidades laborales
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.28 }}
                  className="text-[2rem] leading-[1.1] sm:text-4xl lg:text-5xl font-bold text-retro-text mb-3"
                >
                  Alejandro López
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.36 }}
                  className="text-brand-400 font-pixel font-medium text-[15px] sm:text-base lg:text-lg leading-snug mb-4"
                >
                  Desarrollador Fullstack &amp; Analista de Sistemas
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.42 }}
                  className="text-[15px] sm:text-base text-retro-muted leading-relaxed mb-5 max-w-2xl"
                >
                  Combino análisis de sistemas y desarrollo fullstack para construir aplicaciones web claras y mantenibles. Disfruto entender el problema, definir requisitos y llevar la solución a producción con React, Django/FastAPI y PostgreSQL.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.48 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 text-[11px] sm:text-xs font-pixel font-medium bg-brand-50/40 text-brand-300 border border-brand-200/40 rounded-mac"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.56 }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <PixelButton href="#contact" variant="primary" size="md" className="w-full sm:w-auto">
                    Contactame
                  </PixelButton>
                  <PixelButton href="#projects" variant="secondary" size="md" className="w-full sm:w-auto">
                    Ver proyectos
                  </PixelButton>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.64 }}
                  className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-[13px] font-pixel text-retro-muted"
                >
                  <a
                    href="#contact"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-brand-300 hover:text-brand-400 transition-colors underline underline-offset-4"
                  >
                    Ir al contacto
                  </a>
                  <span aria-hidden="true" className="text-retro-border">•</span>
                  <span className="leading-relaxed">Posadas, Misiones, Argentina</span>
                </motion.div>
              </div>
            </div>
          </div>
        </Window>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <a
          href="#about"
          className="text-retro-muted hover:text-brand-400 transition-colors"
          aria-label="Scroll hacia abajo"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-8 h-8 border border-current rounded-mac flex items-center justify-center"
          >
            <span className="text-[10px]">▼</span>
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
