import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import ParallaxWrapper from '../ui/ParallaxWrapper'
import { testimonials } from '../../data/testimonials'


function Testimonials() {
  return (
    <section className="relative py-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            Client Feedback
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-(--text)">
            What Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative p-7 rounded-2xl border border-(--primary)/15"
              style={{ background: 'var(--bg-secondary)' }}
            >
              <ParallaxWrapper speed={t.speed}>
                <Quote
                  size={28}
                  color="var(--accent)"
                  className="mb-4 opacity-70"
                  fill="var(--accent)"
                />
              </ParallaxWrapper>

              <p className="text-sm text-(--text)/75 leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-(--primary)/10">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-black"
                  style={{ background: 'var(--primary)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-(--text)">{t.name}</div>
                  <div className="text-xs text-(--text)/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials