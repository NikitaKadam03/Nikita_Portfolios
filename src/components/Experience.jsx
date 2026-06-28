import { motion } from 'framer-motion'
import { Building2, MapPin, Calendar } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import { experience } from '../data/portfolioData'

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="Work Experience" subtitle="My Journey" />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent md:left-1/2 md:-translate-x-px" />

          {experience.map((job, index) => (
            <ScrollReveal key={job.id} delay={index * 0.1}>
              <div
                className={`relative mb-12 flex flex-col md:mb-16 md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="hidden w-1/2 md:block" />

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="absolute left-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2"
                >
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-blue-500/30" />
                  <span className="relative h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-[#0F172A]" />
                </motion.div>

                <div className="w-full pl-14 md:w-1/2 md:pl-0 md:pr-8">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`glass gradient-border rounded-2xl p-6 transition-shadow hover:shadow-xl hover:shadow-blue-500/10 ${
                      index % 2 === 0 ? 'md:ml-8' : 'md:mr-8'
                    }`}
                  >
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">{job.role}</h3>
                        <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-blue-400">
                          <Building2 size={14} />
                          {job.company}
                        </div>
                      </div>
                    </div>

                    <div className="mb-4 flex flex-wrap gap-3 text-xs text-gray-400 sm:text-sm">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-cyan-400" />
                        {job.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-cyan-400" />
                        {job.location}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {job.contributions.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-xs leading-relaxed text-gray-400 sm:text-sm"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
