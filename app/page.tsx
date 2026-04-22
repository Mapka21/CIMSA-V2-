import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero-section'
import { StatsBar } from '@/components/home/stats-bar'
import { ClientsSection } from '@/components/home/clients-section'
import { ProjectsSection } from '@/components/home/projects-section'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <StatsBar />
        <ProjectsSection />
        <ClientsSection />
      </main>
      <Footer />
    </>
  )
}
