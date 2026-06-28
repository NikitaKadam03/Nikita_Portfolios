import { motion } from 'framer-motion'
import {
  Code,
  Server,
  Database,
  Wrench,
  Layers,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import { skills } from '../data/portfolioData'

const categoryConfig = {
  Frontend: { icon: Code, color: 'from-blue-500 to-blue-600', glow: 'shadow-blue-500/20' },
  Backend: { icon: Server, color: 'from-cyan-500 to-cyan-600', glow: 'shadow-cyan-500/20' },
  Database: { icon: Database, color: 'from-indigo-500 to-indigo-600', glow: 'shadow-indigo-500/20' },
  Tools: { icon: Wrench, color: 'from-violet-500 to-violet-600', glow: 'shadow-violet-500/20' },
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="Technical Skills" subtitle="What I Work With" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([category, items], catIndex) => {
            const config = categoryConfig[category]
            const Icon = config.icon

            return (
              <ScrollReveal key={category} delay={catIndex * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className={`glass gradient-border h-full rounded-2xl p-6 transition-shadow hover:shadow-xl ${config.glow}`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${config.color}`}
                    >
                      <Icon size={20} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.1 + i * 0.05 }}
                        whileHover={{ scale: 1.08 }}
                        className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white sm:text-sm"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal delay={0.3}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="glass mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/5 p-6"
          >
            <Layers size={20} className="text-blue-400" />
            <span className="text-sm text-gray-400">Also experienced with:</span>
            {['Bootstrap', 'React Query', 'JWT & RBAC', 'Swagger', 'MySQL', 'ASP.NET Core', 'Blazor', 'Vercel'].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-gray-400"
                >
                  {tech}
                </span>
              )
            )}
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
