'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section
      className="w-full min-h-[600px] px-12 py-20 flex justify-between items-center gap-16"
      style={{
        background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
      }}
    >
      <div className="max-w-[600px] flex flex-col gap-6">
        <h1 className="text-5xl font-bold text-white leading-tight">
          Hi, I&apos;m Marouane Daouyny
        </h1>
        <p className="text-lg text-white/85 leading-relaxed">
          Professional Automation & Data Engineer. I specialize in building intelligent AI agents, 
          scraping engines, and high-performance SaaS platforms that solve real-world problems.
        </p>
        <div className="flex gap-4 pt-6">
          <Link
            href="#projects"
            className="px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors"
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="px-8 py-4 text-white font-semibold rounded-lg border-2 border-white hover:bg-white/10 transition-colors"
          >
            Get In Touch
          </Link>
        </div>
      </div>

      <div className="hidden lg:flex w-[400px] h-[400px] rounded-full bg-white/20 items-center justify-center">
        <span className="text-[200px]">👤</span>
      </div>
    </section>
  )
}
