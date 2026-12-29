import { Star } from 'lucide-react'

const reviews = [
  { name: 'Sarah M.', event: 'Wedding — Temecula, CA', quote: 'The trailer was spotless, elegant, and smelled amazing. Our guests kept asking where we found it! It truly elevated our wedding.' },
  { name: 'James R.', event: 'Corporate Event — San Diego, CA', quote: 'Professional from start to finish. On-time delivery, flawless setup, and the nicest restrooms our team has ever used at an event.' },
  { name: 'Elena T.', event: 'Private Party — Palm Springs, CA', quote: 'Worth every penny. Climate control, running water, beautiful finishes — it felt like a hotel bathroom, not a portable restroom.' },
  { name: 'David & Priya K.', event: 'Wedding — Orange County, CA', quote: 'Booking was easy and communication was excellent. The trailer was immaculate and made our wedding day so much smoother.' },
  { name: 'Esmeralda', event: 'Birthday Party', quote: 'Los baños super bonitos, limpios y oliendo rico! El servicio fue espectacular y los dueños muy atentos en todo momento. Algo diferente para tus eventos y nos ayudo a mantener limpio el baño de la casa. Se los recomiendo al 100%! Sin duda los volvería a contratar.' },
]

export function HomeReviewsSection() {
  return (
    <section className="bg-[#f8f3e7] px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#a8842c]">Client Reviews</p>
        <h2 className="mt-3 text-center font-serif text-3xl font-semibold text-neutral-900 sm:text-4xl">What Our Clients Say</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">Real feedback from weddings, celebrations, and events across Southern California.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex gap-1 text-[#c9a227]" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (<Star key={index} className="size-4 fill-[#c9a227]" aria-hidden="true" />))}
              </div>
              <blockquote className="mt-4 leading-relaxed text-neutral-800">&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className="mt-5">
                <p className="font-serif text-lg font-semibold text-neutral-900">{review.name}</p>
                <p className="text-sm text-neutral-500">{review.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="/reviews" className="inline-flex items-center gap-2 rounded-full border border-[#c9a227] px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-[#c9a227] hover:text-white">Read More Reviews</a>
        </div>
      </div>
    </section>
  )
}
