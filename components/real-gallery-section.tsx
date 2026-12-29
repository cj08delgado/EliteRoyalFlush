import Image from 'next/image'

const PHOTOS = [
  { src: '/images/28A79461-FCAD-4FD9-BB1D-D2D30EBA98C1-photo-85023913-CE7C-48B6-BA0B-A04CD37ED104.jpg', alt: 'Elite Royal Flush clean 3-stall luxury restroom trailer', caption: 'Our clean 3-stall trailer' },
  { src: '/images/69A8A43E-76C0-487E-A1A9-2E8087D5ACFF-photo-9137AA68-F8C2-4007-B5E7-35686BCF88C6.jpg', alt: "Women's interior inside the Elite Royal Flush trailer", caption: "Women's interior" },
  { src: '/images/47CA30F8-54C5-450D-835D-496B8404FCD1-photo-D80C5874-CCB8-4E50-9D88-B74ACEACEE1D.jpg', alt: "Men's interior inside the Elite Royal Flush trailer", caption: "Men's interior" },
  { src: '/images/CDD68F8A-946D-48B9-8F18-EF236EB867A8-photo-A94AEDB5-8E4E-4735-BF62-B1494705DE67.jpg', alt: 'Elite Royal Flush trailer exterior with logo and steps', caption: 'Our trailer, ready for your event' },
  { src: '/images/F6D84E59-0E22-4B5D-8180-82D30C49A9DB-photo-E7AC935B-0112-46EC-BE0B-28924341F08E.jpg', alt: 'Ladies doorway and interior of the Elite Royal Flush trailer', caption: 'Ladies entrance' },
  { src: '/images/80217A1F-0B21-411D-9453-DF7F7CB86F51-photo-0B2AB36D-4354-4C10-8506-98B1F1E6985B.jpg', alt: 'Ladies interior inside the Elite Royal Flush trailer', caption: 'Ladies interior' },
  { src: '/images/DCB1CEDA-D2BF-49BF-B4C2-0390EA547244-photo-40F011C7-843E-45D4-ACFB-5D3591DC8F05.jpg', alt: 'Vanity close-up inside the Elite Royal Flush trailer', caption: 'Vanity detail' },
  { src: '/images/C04B5835-50BA-447E-BDD2-5A21F7012FE6-photo-4D9C2F0C-A711-4321-8459-97C3BA6E1079.jpg', alt: "Men's doorway of the Elite Royal Flush trailer at night", caption: "Men's entrance at night" },
]

export function RealGallerySection() {
  return (
    <section id="gallery" className="bg-[#F7F0DD] py-16 text-[#111111] lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#9A7B14]">Real Photos</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">See Our Trailer</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#44403A]">These are real photos of our Elite Royal Flush trailer — outside, inside, and ready for guests.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTOS.map((photo) => (
            <figure key={photo.src}>
              <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image src={photo.src} alt={photo.alt} width={900} height={1100} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/5] w-full object-cover" />
              </div>
              <figcaption className="mt-3 text-sm font-semibold text-[#44403A]">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
