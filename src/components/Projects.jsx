import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Globe, Layers, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import ProjectImage from './ProjectImage'
import ProjectActionButtons from './ProjectActionButtons'
import { projects, liveWebsites } from '../data/portfolioData'

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  const hasModuleTags = project.moduleTags?.length > 0

  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full"
      >
        <div className="gradient-border relative h-full overflow-hidden rounded-2xl bg-[#111827]/80 backdrop-blur-sm transition-shadow duration-300 group-hover:shadow-2xl group-hover:shadow-blue-500/10">
          <div
            className={`relative h-44 overflow-hidden bg-gradient-to-br sm:h-48 ${
              project.image ? 'bg-[#111827]' : project.gradient
            }`}
          >
            {project.image ? (
              <ProjectImage
                src={project.image}
                alt={project.imageAlt || `${project.name} preview`}
              />
            ) : (
              <>
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <motion.div
                  animate={isHovered ? { scale: 1.1, opacity: 0.3 } : { scale: 1, opacity: 0.15 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <Layers size={64} className="text-white/40" />
                </motion.div>
              </>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-transparent to-transparent" />

            <div className="absolute top-4 left-4">
              <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {project.domain}
              </span>
            </div>
          </div>

          <div className="p-6">
            <h3 className="mb-2 text-xl font-bold text-white">{project.name}</h3>
            <p className="mb-4 text-sm leading-relaxed text-gray-400">{project.description}</p>

            <div className="mb-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                <Sparkles size={12} />
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {hasModuleTags ? (
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Modules Developed
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.moduleTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 text-xs font-medium text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Key Features
                </p>
                <ul className="space-y-1.5">
                  {project.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex gap-2 text-xs text-gray-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                      {feature}
                    </li>
                  ))}
                  {project.features.length > 4 && (
                    <li className="text-xs text-gray-500">
                      +{project.features.length - 4} more features
                    </li>
                  )}
                </ul>
              </div>
            )}

            <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-3">
              <p className="text-xs font-semibold text-green-400">Business Impact</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-400">{project.impact}</p>
            </div>

            <ProjectActionButtons
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  )
}

function LiveDeploymentCard({ site, index }) {
  return (
    <motion.a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass group flex flex-col overflow-hidden rounded-xl transition-all hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10"
    >
      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-blue-600/10 to-cyan-600/10 sm:h-36">
        {site.previewImage ? (
          <img
            src={site.previewImage}
            alt={`${site.name} deployment preview`}
            width={400}
            height={250}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Globe size={40} className="text-blue-400/40" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent" />
        <div className="absolute top-2 right-2 rounded-full bg-black/40 p-1.5 backdrop-blur-sm">
          <ExternalLink
            size={12}
            className="text-gray-400 transition-colors group-hover:text-blue-400"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-center gap-1.5">
          <Globe size={14} className="text-blue-400" />
          <p className="text-sm font-semibold text-white">{site.name}</p>
        </div>
        <p className="text-xs text-gray-500">{site.domain}</p>
        <p className="mt-2 truncate text-xs text-cyan-400/70 group-hover:text-cyan-400">
          {site.url.replace('https://', '').replace('www.', '')}
        </p>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="Featured Projects" subtitle="Production Work" />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-16">
            <h3 className="mb-2 text-center text-2xl font-bold text-white">
              Live Deployments
            </h3>
            <p className="mb-8 text-center text-sm text-gray-400">
              10+ production websites delivered across education, manufacturing, and IT sectors
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {liveWebsites.map((site, i) => (
                <LiveDeploymentCard key={site.url} site={site} index={i} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
