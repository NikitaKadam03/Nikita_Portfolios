import { motion } from 'framer-motion'
import { MapPin, Mail, ChevronDown } from 'lucide-react'
import LinkedInIcon from './LinkedInIcon'
import OptimizedImage from './OptimizedImage'
import { personalInfo } from '../data/portfolioData'
import { useTypingEffect } from '../hooks/useTypingEffect'

const PROFILE_SIZES = '(max-width: 640px) 224px, (max-width: 1024px) 256px, 320px'

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.typingRoles)

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-20 pb-16"
    >
      <div className="section-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Available for Opportunities
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-2 text-lg font-medium text-gray-400"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {personalInfo.name.split(' ')[0]}{' '}
            <span className="gradient-text">{personalInfo.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-2 text-xl font-semibold text-white sm:text-2xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mb-6 text-base font-medium text-cyan-400"
          >
            {personalInfo.experience}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-8 flex min-h-[2.5rem] items-center justify-center gap-1 text-lg sm:text-xl lg:justify-start"
          >
            <span className="text-gray-400">I'm a</span>
            <span className="gradient-text font-semibold">
              {typedText}
              <span className="animate-pulse text-blue-400">|</span>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400 lg:justify-start"
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={16} className="text-blue-400" />
              {personalInfo.location}
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail size={16} className="text-blue-400" />
              {personalInfo.email}
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <LinkedInIcon size={16} className="text-blue-400" />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-105 hover:shadow-blue-500/50"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10"
            >
              Get In Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 opacity-30 blur-xl"
            />
            <div className="gradient-border relative rounded-full p-1">
              <div className="overflow-hidden rounded-full bg-[#111827] p-2">
                <OptimizedImage
                  src="/profile.jpg"
                  alt="Nikita Kadam - Software Engineer"
                  width={320}
                  height={320}
                  sizes={PROFILE_SIZES}
                  priority
                  className="h-56 w-56 rounded-full object-cover object-top sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                  wrapperClassName="h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                />
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -right-2 -bottom-2 rounded-xl px-4 py-2 shadow-xl sm:-right-4 sm:bottom-4"
            >
              <p className="text-xs font-medium text-gray-400">MERN Stack</p>
              <p className="text-sm font-bold text-white">Production Ready</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="glass absolute -top-2 -left-2 rounded-xl px-4 py-2 shadow-xl sm:-top-4 sm:-left-4"
            >
              <p className="text-xs font-medium text-gray-400">Experience</p>
              <p className="text-sm font-bold gradient-text">2.5+ Years</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 transition-colors hover:text-white"
        aria-label="Scroll to about section"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={28} />
        </motion.div>
      </motion.a>
    </section>
  )
}
