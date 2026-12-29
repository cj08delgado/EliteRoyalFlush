'use client'

import { useState } from 'react'
import { Crown, Menu, Phone, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Trailers & Packages', href: '/#trailers' },
  { label: 'Availability', href: '/#availability' },
  { label: 'Why Us', href: '/#why' },
  { label: 'How It Works', href: '/#how' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-[#111111] text-[#F7F0DD] shadow-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-10">
        <a href="/#top" className="flex items-center gap-2" aria-label="Elite Royal Flush home">
          <span className="flex size-9 items-center justify-center rounded-full bg-[#C9A227] text-[#111111]"><Crown className="size-5" aria-hidden="true" /></span>
          <span className="font-serif text-lg leading-none sm:text-xl">Elite Royal Flush</span>
        </a>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (<a key={link.label} href={link.href} className="text-sm font-medium transition hover:text-[#C9A227]">{link.label}</a>))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="tel:+14422580122" className="flex items-center gap-1.5 rounded-full border border-[#C9A227]/60 px-3 py-2 text-sm font-bold transition hover:bg-[#C9A227] hover:text-[#111111]" aria-label="Call Elite Royal Flush at 442-258-0122"><Phone className="size-4" aria-hidden="true" />442-258-0122</a>
          <a href="/#deposit" className="hidden rounded-full bg-[#C9A227] px-4 py-2 text-sm font-bold text-[#111111] transition hover:bg-[#F7F0DD] lg:block">Make a Deposit</a>
          <button type="button" onClick={() => setOpen((value) => !value)} className="rounded-full p-2 transition hover:bg-white/10 xl:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X className="size-6" /> : <Menu className="size-6" />}</button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-[#F7F0DD]/15 px-5 py-4 xl:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (<li key={link.label}><a href={link.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium transition hover:bg-white/10 hover:text-[#C9A227]">{link.label}</a></li>))}
            <li><a href="tel:+14422580122" className="block rounded-lg px-3 py-2.5 font-bold text-[#C9A227]">Call 442-258-0122</a></li>
            <li><a href="mailto:eliteroyalflush7@gmail.com" className="block break-all rounded-lg px-3 py-2.5 font-medium">eliteroyalflush7@gmail.com</a></li>
            <li><a href="https://www.instagram.com/eliteroyalflush/" target="_blank" rel="noreferrer" className="block rounded-lg px-3 py-2.5 font-medium">@eliteroyalflush on Instagram</a></li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
