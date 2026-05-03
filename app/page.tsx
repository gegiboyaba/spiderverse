import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CharactersSection } from "@/components/characters-section"
import { MultiverseSection } from "@/components/multiverse-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <CharactersSection />
      <MultiverseSection />
      <Footer />
    </main>
  )
}
