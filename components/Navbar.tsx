'use client'

import Link from 'next/link'

export default function Navbar() {
  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="w-full h-20 px-12 flex justify-between items-center bg-light">
      <div className="text-2xl font-bold text-dark">
        Portfolio
      </div>
      <div className="flex gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-text-primary hover:text-primary transition-colors"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}
