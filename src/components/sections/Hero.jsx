import { motion } from 'framer-motion'
import HeroBackground from './HeroBackground'

const LEGIT_SERVICE_URL = 'https://your-legit-service-link.com' // replace with real link

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      <HeroBackground />

      <div className="relative z-10 max-w-3xl text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-4 rounded-full border border-(--primary)/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-(--primary)"
        >
          Software Engineer · Web Developer
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 text-4xl font-bold leading-tight text-(--text) md:text-6xl"
        >
          I build{' '}
          <span className="text-(--primary)">booking systems</span>,{' '}
          <span className="text-(--accent)">e-commerce</span>, and{' '}
          <span className="text-(--primary)">SaaS</span> that ship.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mb-10 max-w-xl text-lg text-(--text)/70"
        >
          From idea to production — I design and develop web platforms that
          get real customers and clients booking, buying, and converting.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col justify-center gap-4 sm:flex-row"
        >
          <a
            href={LEGIT_SERVICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-(--primary) px-8 py-3.5 font-semibold text-black shadow-[0_0_25px_var(--primary)]/40 transition hover:brightness-110"
          >
            Book a Service →
          </a>

          <a
            href="#portfolio"
            className="rounded-full border border-(--primary)/40 px-8 py-3.5 font-semibold text-(--text) transition hover:border-(--primary)"
          >
            View My Work
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero