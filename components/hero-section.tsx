import Image from 'next/image'

export function HeroSection() {
  return (
    <section id="top" className="bg-[#F7F0DD] text-[#111111]">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-20">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7B14]">Luxury Portable Restrooms</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">Luxury Restrooms, Wherever Your Event Takes You</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#44403A]">Elevate weddings, corporate gatherings, and private events with climate-controlled luxury restroom trailers, hotel-quality finishes, and reliable delivery throughout Southern California.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#booking" className="rounded-full bg-[#111111] px-7 py-3.5 text-sm font-bold text-[#F7F0DD] transition hover:bg-[#C9A227] hover:text-[#111111]">Reserve Your Date</a>
            <a href="#trailers" className="rounded-full border border-[#111111]/30 px-7 py-3.5 text-sm font-bold transition hover:border-[#C9A227] hover:text-[#9A7B14]">View Trailers &amp; Packages</a>
          </div>
          <p className="mt-6 text-base">Call or text <a href="tel:+14422580122" className="font-bold text-[#9A7B14] underline underline-offset-4">442-258-0122</a></p>
        </div>
        <figure className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <Image src="/images/28A79461-FCAD-4FD9-BB1D-D2D30EBA98C1-photo-85023913-CE7C-48B6-BA0B-A04CD37ED104.jpg" alt="Elite Royal Flush clean 3-stall luxury restroom trailer" width={900} height={1100} priority sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/5] w-full object-cover" />
          </div>
          <figcaption className="mt-3 text-sm font-semibold text-[#44403A]">Our clean 3-stall Elite Royal Flush trailer</figcaption>
        </figure>
      </div>
    </section>
  )
}
