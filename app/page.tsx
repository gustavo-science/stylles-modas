import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Collection from "@/components/collection"
import About from "@/components/about"
import Reviews from "@/components/reviews"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Collection />
      <About />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  )
}
