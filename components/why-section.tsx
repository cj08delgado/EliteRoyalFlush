import Image from 'next/image'
import { Sparkles, SprayCan, Truck, ShieldCheck, Gem, CalendarCheck } from 'lucide-react'

const REASONS = [
  { icon: Sparkles, title: 'Luxury appearance', description: 'Restrooms that look and feel like they belong at an upscale venue.' },
  { icon: SprayCan, title: 'Professionally cleaned', description: 'Every unit arrives spotless, fully stocked, and guest-ready.' },
  { icon: Truck, title: 'Delivered & picked up', description: 'We handle drop-off and pickup so you never have to think about it.' },
  { icon: ShieldCheck, title: 'Reliable service', description: 'On-time, dependable, and communicative from first call to final pickup.' },
  { icon: Gem, title: 'Perfect for upscale events', description: 'A presentation that matches weddings, galas, and special occasions.' },
  { icon: CalendarCheck, title: 'Easy booking process', description: 'Make a deposit, confirm the details, and consider it handled.' },
]

export function WhySection() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7B14]">Why Elite Royal Flush</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">The difference is in the details</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#44403A]">This isn&apos;t a regular porta-potty company. Elite Royal Flush is the standard you want when the experience matters.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason) => { const Icon = reason.icon; return (<li key={reason.title} className="flex gap-3"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#C9A227]/15 text-[#9A7B14]"><Icon className="size-5" aria-hidden="true" /></span><span><span className="block font-bold">{reason.title}</span><span className="mt-1 block text-sm leading-relaxed text-[#44403A]">{reason.description}</span></span></li>) })}
          </ul>
        </div>
        <figure className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/CDD68F8A-946D-48B9-8F18-EF236EB867A8-photo-A94AEDB5-8E4E-4735-BF62-B1494705DE67.jpg" alt="Elite Royal Flush trailer exterior with logo and entry steps" width={900} height={1100} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/5] w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-sm font-semibold text-[#44403A]">Our Elite Royal Flush trailer, ready for guests</figcaption>
        </figure>
      </div>
    </section>
  )
}
