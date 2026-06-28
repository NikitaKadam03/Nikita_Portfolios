import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Copy, Check, MapPin } from 'lucide-react'
import LinkedInIcon from './LinkedInIcon'
import SectionHeading from './SectionHeading'
import ScrollReveal from './ScrollReveal'
import { personalInfo } from '../data/portfolioData'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="section-container">
        <SectionHeading title="Get In Touch" subtitle="Contact" />

        <ScrollReveal>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="glass gradient-border mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-12"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30"
            >
              <Mail size={28} className="text-white" />
            </motion.div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm font-medium text-green-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for Opportunities
            </div>

            <p className="mx-auto mt-4 mb-8 max-w-md text-sm leading-relaxed text-gray-400">
              {personalInfo.availability}
            </p>

            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-gray-500">Email</p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="gradient-text text-xl font-bold transition-opacity hover:opacity-80 sm:text-2xl"
              >
                {personalInfo.email}
              </a>
            </div>

            <motion.button
              type="button"
              onClick={copyEmail}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-shadow hover:shadow-blue-500/40"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={18} />
                    Copied!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Copy size={18} />
                    Copy Email
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/5 pt-8">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
              >
                <LinkedInIcon size={18} className="text-blue-400" />
                LinkedIn Profile
              </a>
              <span className="flex items-center gap-2 text-sm text-gray-400">
                <MapPin size={18} className="text-cyan-400" />
                {personalInfo.location}
              </span>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
