import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import { education, certifications } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="Education & Certifications" subtitle="Academic Background" />

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="space-y-4">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
                  <GraduationCap size={20} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Education</h3>
              </div>

              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  whileHover={{ x: 4 }}
                  className="glass gradient-border rounded-2xl p-6 transition-shadow hover:shadow-lg hover:shadow-blue-500/10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-400">
                        <BookOpen size={14} className="text-blue-400" />
                        {edu.institution}
                      </p>
                    </div>
                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="mt-3 inline-block rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-400">
                    {edu.score}
                  </p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-purple-500">
                  <Award size={20} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Certifications & Training</h3>
              </div>

              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="glass flex items-center gap-4 rounded-xl p-4 transition-colors hover:border-blue-500/20"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-500/10">
                      <Award size={16} className="text-violet-400" />
                    </div>
                    <p className="text-sm text-gray-300">{cert}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass mt-6 rounded-2xl border border-white/5 p-6"
              >
                <p className="text-sm font-semibold text-white">Languages</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { lang: 'English', level: 'Professional Working' },
                    { lang: 'Hindi', level: 'Fluent' },
                    { lang: 'Marathi', level: 'Native' },
                  ].map(({ lang, level }) => (
                    <div
                      key={lang}
                      className="rounded-lg bg-white/5 px-3 py-2 text-center"
                    >
                      <p className="text-sm font-medium text-white">{lang}</p>
                      <p className="text-xs text-gray-500">{level}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
