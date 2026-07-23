import { motion } from 'framer-motion'
import { MessageSquare, FileSearch, Code2, Rocket } from 'lucide-react'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Book a Call',
    description: 'You reach out through my service page and we talk through what you need — booking system, store, or SaaS product.',
    speed: 15,
  },
  {
    icon: FileSearch,
    step: '02',
    title: 'Scope & Plan',
    description: 'I break your idea into a clear plan — features, timeline, and cost — so there are no surprises once work starts.',
    speed: 25,
  },
  {
    icon: Code2,
    step: '03',
    title: 'Build',
    description: 'I develop your platform in stages, with regular updates so you always know exactly where things stand.',
    speed: 15,
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Launch & Support',
    description: 'Your site goes live. I stay on for fixes, updates, and support as your business grows.',
    speed: 25,
  },
]

function Process() {
  return (
    <section id="process" className="relative py-24 px-6" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-(--text)">
            From Idea to Launch
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Connecting line — desktop only */}
          <div
            className="hidden md:block absolute top-10 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, var(--primary), var(--accent), var(--primary), transparent)', opacity: 0.3 }}
          />

          {steps.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative text-center"
              >
                <ParallaxWrapper speed={item.speed}>
                  <div
                    className="relative z-10 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-5"
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--primary)',
                      boxShadow: '0 0 20px var(--primary)/20',
                    }}
                  >
                    <Icon size={26} color="var(--primary)" />
                  </div>
                </ParallaxWrapper>

                <span className="text-xs font-bold tracking-widest text-(--accent)">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-2 text-(--text)">
                  {item.title}
                </h3>
                <p className="text-sm text-(--text)/60 leading-relaxed px-2">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Process