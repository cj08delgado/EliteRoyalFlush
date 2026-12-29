import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { PackagesSection } from '@/components/packages-section'
import { AvailabilitySection } from '@/components/availability-section'
import { WhySection } from '@/components/why-section'
import { RealGallerySection } from '@/components/real-gallery-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { HomeReviewsSection } from '@/components/home-reviews-section'
import { QuoteFormSection } from '@/components/quote-form-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <div id="trailers" className="scroll-mt-20">
          <PackagesSection />
        </div>
        <AvailabilitySection />
        <WhySection />
        <RealGallerySection />
        <HowItWorksSection />
        <HomeReviewsSection />
        <QuoteFormSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
