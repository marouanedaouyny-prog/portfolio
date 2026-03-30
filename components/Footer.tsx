'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full h-20 px-12 flex justify-between items-center bg-dark border-t border-white/10">
      <p className="text-sm text-white/50">
        &copy; 2026 Portfolio. All rights reserved.
      </p>
      <div className="flex gap-6">
        <Link href="#" className="text-sm text-white/70 hover:text-white transition-colors">
          Privacy
        </Link>
        <Link href="#" className="text-sm text-white/70 hover:text-white transition-colors">
          Terms
        </Link>
      </div>
    </footer>
  )
}
