import { motion } from 'framer-motion'
import { Code2, Rocket, Layers, Briefcase } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import { aboutSummary } from '../data/portfolioData'

const statIcons = [Briefcase, Rocket, Layers, Code2]

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <ScrollReveal className="lg:col-span-3">
            <div className="glass gradient-border rounded-2xl p-6 sm:p-8">
              <p className="mb-6 text-lg leading-relaxed text-gray-300">
                {aboutSummary.intro}
              </p>
              <ul className="space-y-4">
                {aboutSummary.highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-3 text-sm leading-relaxed text-gray-400 sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {aboutSummary.stats.map((stat, i) => {
                const Icon = statIcons[i]
                return (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className="glass gradient-border group rounded-2xl p-5 text-center transition-shadow hover:shadow-lg hover:shadow-blue-500/10"
                  >
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/20">
                      <Icon size={20} />
                    </div>
                    <p className="gradient-text text-2xl font-bold sm:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-xs text-gray-400 sm:text-sm">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass mt-4 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-5"
            >
              <p className="text-sm font-semibold text-white">Tech Focus</p>
              <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                React.js · Next.js · TypeScript · Node.js · MongoDB · MERN Stack · FinTech · Payment Gateways
              </p>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
