import { ExternalLink } from 'lucide-react'
import GitHubIcon from './GitHubIcon'

export default function ProjectActionButtons({ githubUrl = '#', liveUrl = '#' }) {
  const liveHref = liveUrl || '#'
  const githubHref = githubUrl || '#'

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <a
        href={githubHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white sm:text-sm"
      >
        <GitHubIcon size={14} />
        GitHub
      </a>
      <a
        href={liveHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 px-3 py-2 text-xs font-medium text-white shadow-md shadow-blue-500/20 transition-all hover:shadow-blue-500/40 sm:text-sm"
      >
        <ExternalLink size={14} />
        Live
      </a>
    </div>
  )
}
