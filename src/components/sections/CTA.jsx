import { motion } from 'framer-motion'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const LEGIT_SERVICE_URL = 'https://your-legit-service-link.com' // same link as Hero/Services

function CTA() {
  return (
    <section className="relative py-28 px-6 overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* Background glow */}
      <ParallaxWrapper speed={30}>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, var(--primary) 0%, var(--accent) 60%, transparent 80%)',
            opacity: 0.15,
          }}
        />
      </ParallaxWrapper>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative max-w-2xl mx-auto text-center"
      >
        <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
          Ready When You Are
        </span>
        <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-(--text) leading-tight">
          Let's Build Something That{' '}
          <span className="text-(--accent)">Converts</span>
        </h2>
        <p className="text-(--text)/70 mb-10 leading-relaxed max-w-lg mx-auto">
          Whether it's a booking system, an online store, or a full SaaS
          product — the next step is a quick conversation. No obligation,
          just a clear plan for what your project actually needs.
        </p>

        
         <a href={LEGIT_SERVICE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 rounded-full font-bold text-lg text-black
                     bg-(--primary) hover:brightness-110 transition
                     shadow-[0_0_35px_var(--primary)]/40"
        >
          Book a Service Now →
        </a>
      </motion.div>
    </section>
  )
}

export default CTA