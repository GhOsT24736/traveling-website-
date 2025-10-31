import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { SearchBar } from "@/components/search-bar"
import { FeaturedDestinations } from "@/components/featured-destinations"
import { Features } from "@/components/features"
import { Testimonials } from "@/components/testimonials"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <SearchBar />
      <FeaturedDestinations />
      <Features />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
