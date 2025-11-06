import Header from "@/components/header"
import Hero from "@/components/hero"
import Collections from "@/components/collections"
import Benefits from "@/components/benefits"
import Testimonials from "@/components/testimonials"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Collections />
      <Benefits />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  )
}
