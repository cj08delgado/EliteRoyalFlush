import { AtSign, Crown, Mail, Phone } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Trailers & Packages', href: '/#trailers' },
  { label: 'Services', href: '/#services' },
  { label: 'Availability', href: '/#availability' },
  { label: 'Why Us', href: '/#why' },
  { label: 'How It Works', href: '/#how' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Make a Deposit', href: '/#deposit' },
  { label: 'Contact', href: '/#contact' },
]

export function SiteFooter() {
  return (
    <footer className="bg-[#111111] text-[#F7F0DD]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 lg:px-10">
        <div>
          <div className="flex items-center gap-2"><Crown className="size-6 text-[#C9A227]" aria-hidden="true" /><span className="font-serif text-2xl">Elite Royal Flush</span></div>
          <p className="mt-4 max-w-sm leading-relaxed text-[#F7F0DD]/75">Luxury restrooms, wherever you celebrate. Serving weddings, events, businesses, and special occasions across Southern California.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#C9A227]">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {FOOTER_LINKS.map((link) => (<li key={link.label}><a href={link.href} className="text-[#F7F0DD]/85 transition hover:text-[#C9A227]">{link.label}</a></li>))}
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#C9A227]">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li><a href="tel:+14422580122" className="flex items-center gap-2 font-semibold transition hover:text-[#C9A227]"><Phone className="size-4" aria-hidden="true" />442-258-0122</a></li>
            <li><a href="mailto:eliteroyalflush7@gmail.com" className="flex items-center gap-2 break-all font-semibold transition hover:text-[#C9A227]"><Mail className="size-4 shrink-0" aria-hidden="true" />eliteroyalflush7@gmail.com</a></li>
            <li><a href="https://www.instagram.com/eliteroyalflush/" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold transition hover:text-[#C9A227]"><AtSign className="size-4" aria-hidden="true" />@eliteroyalflush on Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#F7F0DD]/15 px-5 py-5 text-center text-sm text-[#F7F0DD]/65">© {new Date().getFullYear()} Elite Royal Flush. All rights reserved.</div>
    </footer>
  )
}
