import { Heart } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-[#111827]/50 py-8">
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-gray-500">
          © {year} {personalInfo.name}. All rights reserved.
        </p>
        <p className="flex items-center gap-1 text-sm text-gray-500">
          Built with
          <Heart size={14} className="text-red-400" fill="currentColor" />
          using React & Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
