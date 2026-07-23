import { motion } from 'framer-motion'
import { Code2, Target, Zap } from 'lucide-react'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Builder',
    text: 'From database design to the pixels the user clicks — I handle the whole build, not just one layer.',
  },
  {
    icon: Target,
    title: 'Business-First Approach',
    text: 'Every project starts with how your business actually operates, not a generic template forced to fit.',
  },
  {
    icon: Zap,
    title: 'Fast, Clear Delivery',
    text: 'Regular updates, realistic timelines, and no disappearing for weeks between check-ins.',
  },
]

function About() {
  return (
    <section id="about" className="relative py-24 px-6" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-(--text)">
            The Developer Behind Your Next Platform
          </h2>
          <p className="text-(--text)/70 leading-relaxed mb-4">
            I'm a software engineer and web developer focused on one thing:
            building platforms that get real customers taking real action —
            booking a service, completing a purchase, or subscribing to a
            product.
          </p>
          <p className="text-(--text)/70 leading-relaxed mb-8">
            Whether you need a booking system for your business, a full
            e-commerce store, or a SaaS product built from the ground up, I
            handle the entire process — from planning to launch to support
            after you're live.
          </p>

          
         <a   href="#contact"
            className="inline-block px-7 py-3 rounded-full font-semibold
                       bg-(--primary) text-black hover:brightness-110 transition"
          >
            Let's Work Together
          </a>
        </motion.div>

        {/* Right: highlight cards */}
        <div className="space-y-5">
          {highlights.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-(--primary)/15"
                style={{ background: 'var(--bg)' }}
              >
                <ParallaxWrapper speed={15 + i * 5}>
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: 'var(--primary)', opacity: 0.15 }}
                  >
                    <Icon size={20} color="var(--primary)" />
                  </div>
                </ParallaxWrapper>
                <div>
                  <h3 className="font-bold text-(--text) mb-1">{item.title}</h3>
                  <p className="text-sm text-(--text)/60 leading-relaxed">{item.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About