'use client'

import Link from 'next/link'

export default function Contact() {
  const socialLinks = [
    { icon: '🐙', label: 'GitHub', href: '#' },
    { icon: '💼', label: 'LinkedIn', href: '#' },
    { icon: '🐦', label: 'Twitter', href: '#' },
  ]

  return (
    <section id="contact" className="w-full py-[120px] px-12 flex flex-col gap-12 bg-dark">
      <div className="flex flex-col gap-4 items-center">
        <h2 className="text-4xl font-bold text-white text-center">
          Get In Touch
        </h2>
        <p className="text-lg text-white/70 text-center">
          Have a project in mind? Let&apos;s work together!
        </p>
      </div>

      <div className="flex flex-col gap-6 items-center">
        <Link
          href="mailto:hello@portfolio.com"
          className="px-10 py-5 bg-primary text-white font-medium text-lg rounded-xl hover:bg-primary/90 transition-colors flex items-center gap-3"
        >
          <span>📧</span>
          hello@portfolio.com
        </Link>

        <div className="flex gap-4 pt-8">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl hover:bg-white/20 transition-colors"
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
