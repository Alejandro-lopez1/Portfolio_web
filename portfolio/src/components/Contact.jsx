import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import Window from './ui/Window'
import Section from './ui/Section'
import ContactForm from './ui/ContactForm'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'alejandro.lopez14591@gmail.com',
    href: 'mailto:alejandro.lopez14591@gmail.com',
    external: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@Alejandro-lopez1',
    href: 'https://github.com/Alejandro-lopez1',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Alejandro Lopez',
    href: 'https://www.linkedin.com/in/alejandro-lopez-analyst/',
    external: true,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+5493765482171',
    href: 'https://wa.me/5493765482171',
    external: true,
    placeholder: false,
  },
]

export default function Contact() {
  return (
    <Section
      id="contact"
      title="Contacto"
      subtitle="Si tenés una vacante o una oportunidad que encaje con mi perfil, escribime y conversemos."
    >
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6 items-start">
        <Window title="contact_info.sh" variant="terminal" className="min-w-0">
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-retro-border">
              <span className="mac-btn-close" />
              <span className="mac-btn-minimize" />
              <span className="mac-btn-maximize" />
              <span className="ml-2 text-[11px] text-retro-muted font-mono">
                terminal — bash
              </span>
            </div>

            <div className="space-y-3 font-mono text-sm">
              <div className="flex items-start gap-2">
                <span className="text-brand-400 shrink-0">$</span>
                <span className="text-retro-text">cat contact_info.json</span>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="pl-4 border-l border-retro-border space-y-2"
              >
                {contacts.map((item) => {
                  const content = (
                    <>
                      <item.icon
                        size={16}
                        className="text-brand-400 shrink-0 group-hover:text-brand-300 transition-colors"
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] text-retro-muted font-pixel">
                          {item.label}
                        </p>
                        <p className={`text-xs group-hover:text-brand-300 transition-colors break-all sm:break-words ${item.placeholder ? 'text-retro-muted italic' : 'text-retro-text'}`}>
                          {item.value}
                        </p>
                      </div>
                    </>
                  )

                  if (item.placeholder) {
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 py-2 px-3 rounded-mac opacity-80"
                        title="Completá este dato en el código"
                      >
                        {content}
                      </div>
                    )
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 py-2 px-3 rounded-mac hover:bg-white/5 transition-colors group"
                    >
                      {content}
                    </a>
                  )
                })}
              </motion.div>

              <div className="flex items-start gap-2 pt-2 min-w-0">
                <span className="text-brand-400 shrink-0">$</span>
                <span className="text-retro-text flex items-start gap-1.5 min-w-0">
                  <MapPin size={12} className="text-retro-muted shrink-0 mt-0.5" />
                  <span className="min-w-0 break-words">Posadas, Misiones, Argentina (remoto / presencial)</span>
                </span>
              </div>

              <div className="flex items-start gap-2 min-w-0">
                <span className="text-brand-400 shrink-0">$</span>
                <span className="text-retro-text flex items-start gap-1.5 min-w-0">
                  <Clock size={12} className="text-retro-muted shrink-0 mt-0.5" />
                  <span className="min-w-0 break-words">Tiempo de respuesta: 12 - 24 hs</span>
                </span>
              </div>

              <div className="flex items-start gap-2 min-w-0">
                <span className="text-brand-400 shrink-0">$</span>
                <span className="text-retro-text min-w-0 break-words">echo &quot;Listo para conversar&quot;</span>
              </div>
              <div className="flex items-start gap-2 min-w-0">
                <span className="text-brand-400 shrink-0">→</span>
                <span className="text-brand-300 min-w-0 break-words">Listo para conversar</span>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-brand-400">$</span>
                <span className="terminal-cursor" />
              </div>
            </div>
          </div>
        </Window>

        <div id="contact-form" className="scroll-mt-24 min-w-0">
          <Window title="contacto.form" className="min-w-0">
            <div className="p-5 sm:p-6">
              <p className="text-sm sm:text-xs text-retro-muted mb-4 leading-relaxed">
                ¿Preferís escribir directo? Usá el email o WhatsApp. Si querés, dejame un mensaje por acá.
              </p>
              <ContactForm
                source="Contacto"
                submitLabel="Enviar mensaje"
              />
            </div>
          </Window>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-16 pt-6 border-t border-retro-border">
        <p className="text-center text-retro-muted text-xs">
          &copy; {new Date().getFullYear()} Alejandro López · Desarrollador Fullstack &amp; Analista de Sistemas
        </p>
      </div>
    </Section>
  )
}
