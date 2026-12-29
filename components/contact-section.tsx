import { AtSign, Mail, MapPin, Phone } from 'lucide-react'

const CONTACT_ITEMS = [
  { icon: Phone, label: 'Phone', value: '442-258-0122', href: 'tel:+14422580122', note: '' },
  { icon: Mail, label: 'Email', value: 'eliteroyalflush7@gmail.com', href: 'mailto:eliteroyalflush7@gmail.com', note: '' },
  { icon: AtSign, label: 'Instagram', value: '@eliteroyalflush', href: 'https://www.instagram.com/eliteroyalflush/', note: '' },
  { icon: MapPin, label: 'Service Area', value: 'Imperial Valley, Yuma & San Diego', href: '', note: 'Outside these areas? Contact us — we travel!' },
]

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <div className="rounded-3xl bg-[#111111] p-8 text-[#F7F0DD] sm:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C9A227]">Get in Touch</p>
        <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Ready to Elevate Your Event?</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#F7F0DD]/80">Contact us today for a free quote. Our team will help you choose the perfect luxury restroom trailer for your event.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {CONTACT_ITEMS.map((item) => {
            const Icon = item.icon
            const content = (<><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#C9A227]/15 text-[#C9A227]"><Icon className="size-5" aria-hidden="true" /></span><span><span className="block text-sm text-[#F7F0DD]/65">{item.label}</span><span className="block break-all text-lg font-bold">{item.value}</span>{item.note ? <span className="mt-1 block text-sm text-[#F7F0DD]/70">{item.note}</span> : null}</span></>)
            return item.href ? (<a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined} className="flex items-center gap-4 rounded-2xl border border-[#F7F0DD]/15 p-5 transition hover:border-[#C9A227]">{content}</a>) : (<div key={item.label} className="flex items-center gap-4 rounded-2xl border border-[#F7F0DD]/15 p-5">{content}</div>)
          })}
        </div>
      </div>
    </section>
  )
}
