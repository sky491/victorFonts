import Hero from '../components/sections/Hero'
import TrustBar from '../components/sections/TrustBar'
import Services from '../components/sections/Services'
import Process from '../components/sections/Process'
import Portfolio from '../components/sections/Portfolio'
import TechStack from '../components/sections/TechStack'
import Testimonials from '../components/sections/Testimonials'
import About from '../components/sections/About'
import FAQ from '../components/sections/FAQ'
import CTA from '../components/sections/CTA'
import Contact from '../components/sections/Contact'

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Process />
      <Portfolio />
      <TechStack />
      <Testimonials />
      <About />
      <FAQ />
      <CTA />
      <Contact />
    </>
  )
}

export default Home