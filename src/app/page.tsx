import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Integrations from "./components/Integrations"
import Pricing from "./components/Pricing"
import CtaBanner from "./components/CtaBanner"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <Integrations />
        <Pricing />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
