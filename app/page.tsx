import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import SecondaryHero from "@/components/secondary-hero"
import FeaturesSection from "@/components/features-section"
import BorderlessTransfers from "@/components/borderless-transfers"
import DownloadApp from "@/components/download-app"
import Testimonials from "@/components/testimonials"
import Newsletter from "@/components/newsletter"
import ClientLogos from "@/components/client-logos"
import Footer from "@/components/footer"

export default function FastPayLanding() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <SecondaryHero />
      <FeaturesSection />
      <BorderlessTransfers />
      <DownloadApp />
      <Testimonials />
      <Newsletter />
      <ClientLogos />
      <Footer />
    </div>
  )
}
