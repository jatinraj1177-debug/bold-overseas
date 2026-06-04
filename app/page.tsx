import Navbar from '@/components/navbar'
import HeroSection from '@/components/hero-section'
import AboutSection from '@/components/about-section'
import StudyDestinations from '@/components/study-destinations'
import ServicesSection from '@/components/services-section'
import TestimonialSection from '@/components/testimonial-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialSection />
      <Footer />
    </main>
  )
}
