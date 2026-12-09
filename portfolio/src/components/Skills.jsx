import { motion } from 'framer-motion'
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiFramer,
  SiPython,
  SiDjango,
  SiFastapi,
  SiOpenjdk,
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiPandas,
  SiNumpy,
  SiDbeaver,
  SiPhpmyadmin,
  SiGit,
  SiGithub,
  SiDocker,
  SiLinux,
  SiJira,
  SiGithubcopilot,
  SiOpencode,
  SiOllama,
  SiIntellijidea,
  SiPostman,
  SiFigma,
  SiTrello,
  SiObsidian,
  SiDiagramsdotnet,
  SiLucid,
  SiMiro,
  SiNotion,
} from 'react-icons/si'
import {
  FaChartArea,
  FaChartColumn,
  FaChartLine,
  FaChartPie,
  FaFileExcel,
  FaPalette,
  FaTerminal,
} from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'
import Section from './ui/Section'
import Badge from './ui/Badge'
import PixelIcon from './ui/PixelIcon'

const skillIcons = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  Vite: SiVite,
  'Tailwind CSS': SiTailwindcss,
  'Framer Motion': SiFramer,

  Python: SiPython,
  Django: SiDjango,
  'Django REST Framework': SiDjango,
  FastAPI: SiFastapi,
  Java: SiOpenjdk,
  'Spring Boot': SiSpringboot,

  Excel: FaFileExcel,
  'Power BI': FaChartColumn,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Matplotlib: FaChartLine,
  Seaborn: FaChartArea,
  DBeaver: SiDbeaver,
  phpMyAdmin: SiPhpmyadmin,

  Git: SiGit,
  Docker: SiDocker,
  Linux: SiLinux,
  SSH: FaTerminal,
  Jira: SiJira,

  'Git/GitHub': [SiGit, SiGithub],
  'GitHub Copilot': SiGithubcopilot,
  BI: FaChartPie,
  OpenCode: SiOpencode,
  Ollama: SiOllama,
  'IntelliJ IDEA': SiIntellijidea,
  'VS Code': VscVscode,
  Postman: SiPostman,
  Figma: SiFigma,
  Canva: FaPalette,

  Trello: SiTrello,
  Obsidian: SiObsidian,
  'Draw.io': SiDiagramsdotnet,
  Lucidchart: SiLucid,
  Miro: SiMiro,
  Notion: SiNotion,
}

const categories = [
  {
    id: 'frontend',
    icon: 'react',
    label: 'Frontend',
    color: 'brand',
    items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    icon: 'django',
    label: 'Backend',
    color: 'deep',
    items: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Java'],
  },
  {
    id: 'data',
    icon: 'database',
    label: 'Datos',
    color: 'brand',
    items: ['PostgreSQL', 'MySQL', 'SQL', 'Pandas'],
  },
  {
    id: 'devops',
    icon: 'docker',
    label: 'Entrega & tooling',
    color: 'outline',
    items: ['Git/GitHub', 'Docker', 'Linux'],
  },
]

const alsoKnow = [
  'Spring Boot',
  'Excel',
  'Power BI',
  'NumPy',
  'Matplotlib',
  'Seaborn',
  'DBeaver',
  'phpMyAdmin',
  'SSH',
  'Jira',
  'Trello',
  'Postman',
  'Figma',
  'Canva',
  'Obsidian',
  'Draw.io',
  'Lucidchart',
  'Miro',
  'Notion',
  'GitHub Copilot',
  'OpenCode',
  'Ollama',
  'IntelliJ IDEA',
  'VS Code',
  'Framer Motion',
]

function SkillBadge({ name, color }) {
  const icon = skillIcons[name]
  const icons = Array.isArray(icon) ? icon : icon ? [icon] : []

  return (
    <Badge color={color} className="gap-1.5">
      {icons.length > 0 && (
        <span
          className="inline-flex items-center gap-0.5 shrink-0"
          aria-hidden="true"
        >
          {icons.map((Icon, i) => (
            <Icon key={i} size={12} />
          ))}
        </span>
      )}
      {name}
    </Badge>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Stack principal para el rol que ofrezco hoy. El resto lo uso según el proyecto."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: i * 0.06 }}
            className="bg-retro-surface rounded-mac border border-retro-border p-5 shadow-apple hover:shadow-apple-lg transition-shadow duration-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <PixelIcon name={cat.icon} size={36} />
              <div>
                <p className="text-[9px] font-pixel uppercase tracking-[0.18em] text-brand-400">
                  Stack principal
                </p>
                <h3 className="text-sm font-semibold text-retro-text font-sans">
                  {cat.label}
                </h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((skill) => (
                <SkillBadge key={skill} name={skill} color={cat.color} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="mt-6 bg-retro-surface/60 rounded-mac border border-retro-border p-5"
      >
        <p className="text-[10px] font-pixel uppercase tracking-[0.18em] text-retro-muted mb-3">
          También uso / conozco
        </p>
        <div className="flex flex-wrap gap-1.5">
          {alsoKnow.map((skill) => (
            <SkillBadge key={skill} name={skill} color="outline" />
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
