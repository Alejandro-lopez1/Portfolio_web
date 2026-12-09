import { motion } from 'framer-motion'
import Window from './ui/Window'
import PixelButton from './ui/PixelButton'

const tags = ['React', 'TypeScript', 'Django', 'Python', 'PostgreSQL', 'SQL']

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-500/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-3xl mx-auto"
      >
        <Window title="Desarrollador Fullstack & Analista de Sistemas" className="overflow-visible">
          <div className="p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="shrink-0"
              >
                <div className="w-28 h-32 sm:w-36 sm:h-44 rounded-mac border-2 border-brand-200 overflow-hidden shadow-apple-lg bg-retro-bg">
                  <img
                    src="/foto-perfil.png"
                    alt="Foto de perfil de Alejandro Lopez"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                  />
                </div>
              </motion.div>

              <div className="text-center sm:text-left flex-1 min-w-0">
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 }}
                  className="text-[11px] font-pixel uppercase tracking-[0.2em] text-retro-muted mb-2"
                >
                  Disponible para proyectos
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-retro-text leading-tight mb-2"
                >
                  Alejandro López
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  className="text-brand-400 font-pixel font-medium text-sm sm:text-base mb-3"
                >
                  Desarrollador Fullstack &amp; Analista de Sistemas
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.45 }}
                  className="text-sm text-retro-muted leading-relaxed mb-4 max-w-xl"
                >
                  Diseño y desarrollo aplicaciones web para [COMPLETAR: tipo de cliente] que necesitan [COMPLETAR: problema que resolvés], con foco en [COMPLETAR: resultado concreto, ej. ordenar procesos / ahorrar tiempo / vender más].
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex flex-wrap justify-center sm:justify-start gap-2 mb-6"
                >
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[11px] font-pixel font-medium bg-brand-50/40 text-brand-300 border border-brand-200/40 rounded-mac"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start"
                >
                  <PixelButton href="#contact" variant="primary" size="md">
                    Contactame
                  </PixelButton>
                  <PixelButton href="#projects" variant="secondary" size="md">
                    Ver proyectos
                  </PixelButton>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="mt-4 flex items-center justify-center sm:justify-start gap-3 text-[11px] font-pixel text-retro-muted"
                >
                  <a
                    href="#contact"
                    className="hover:text-brand-400 transition-colors underline underline-offset-2"
                  >
                    Ir al contacto
                  </a>
                  <span aria-hidden="true">·</span>
                  <span>[COMPLETAR: ciudad/país o remoto]</span>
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          className="text-retro-muted hover:text-brand-400 transition-colors"
          aria-label="Scroll hacia abajo"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-6 border-2 border-current rounded-mac flex items-center justify-center"
          >
            <span className="text-[10px]">▼</span>
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
