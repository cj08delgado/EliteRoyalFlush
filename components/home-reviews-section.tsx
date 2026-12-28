import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Sarah M.',
    event: 'Wedding — Temecula, CA',
    quote:
      'The trailer was spotless, elegant, and smelled amazing. Our guests kept commenting on how nice the restrooms were — it truly elevated our wedding.',
  },
  {
    name: 'James R.',
    event: 'Corporate Event — San Diego, CA',
    quote:
      'Professional from start to finish. On-time delivery, immaculate units, and the attendant kept everything perfect throughout our company gala.',
  },
  {
    name: 'Elena T.',
    event: 'Private Party — Palm Springs, CA',
    quote:
      'Worth every penny. Climate control, running water, beautiful mirrors and lighting — it felt like a luxury hotel bathroom, not a portable restroom.',
  },
  {
    name: 'David & Priya K.',
    event: 'Wedding — Orange County, CA',
    quote:
      'Booking was easy and communication was excellent. The trailer arrived early, looked stunning, and our guests were genuinely impressed.',
  },
]

export function HomeReviewsSection() {
  return (
    <section id="reviews" className="bg-[#f8f3e8] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Reviews
          </p>
          <h2 className="mt-3 font-serif text-3xl text-balance text-black sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 leading-relaxed text-black/70">
            Real feedback from weddings, corporate events, and private parties
            across Southern California.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rounded-2xl border border-gold/40 bg-white p-6 shadow-sm sm:p-8"
            >
              <div
                className="flex gap-1 text-gold"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-4 fill-gold"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-4 leading-relaxed text-black/80">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5">
                <p className="font-serif text-lg text-black">{review.name}</p>
                <p className="text-sm text-black/60">{review.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
