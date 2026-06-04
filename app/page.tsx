import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import StudyDestinations from '@/components/study-destinations'
import ServicesSection from '@/components/services-section'
import TrustFeatures from '@/components/trust-features'
import TestimonialSection from '@/components/testimonial-section'
import FinalCTA from '@/components/final-cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StudyDestinations />
      <TrustFeatures />
      <ServicesSection />
      <TestimonialSection />
      <FinalCTA />
      <Footer />
    </main>
  )
}
