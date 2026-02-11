import Header from '@/components/header'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Equipment from '@/components/equipment'
import Leadership from '@/components/leadership'
import Clients from '@/components/clients'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Equipment />
      <Leadership />
      <Clients />
      <Contact />
      <Footer />
    </main>
  )
}
