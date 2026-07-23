import { motion } from 'framer-motion'
import ParallaxWrapper from '../ui/ParallaxWrapper'
import { services, LEGIT_SERVICE_URL } from '../../data/services'


function Services() {
  return (
    <section id="services" className="relative py-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            What I Build
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-(--text)">
            Services That Get Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative p-8 rounded-2xl border border-(--primary)/15
                           hover:border-(--primary)/50 transition-all duration-300
                           overflow-hidden"
                style={{ background: 'var(--bg-secondary)' }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0
                             group-hover:opacity-20 transition-opacity duration-500 blur-2xl"
                  style={{ background: 'var(--accent)' }}
                />

                <ParallaxWrapper speed={service.speed}>
                  <div
                    className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'var(--primary)', opacity: 0.15 }}
                  >
                    <Icon size={22} color="var(--primary)" />
                  </div>
                </ParallaxWrapper>

                <h3 className="relative text-xl font-bold mb-3 text-(--text)">
                  {service.title}
                </h3>
                <p className="relative text-sm text-(--text)/65 mb-5 leading-relaxed">
                  {service.description}
                </p>

                <ul className="relative space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-xs text-(--text)/50 flex items-center gap-2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: 'var(--accent)' }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                
                <a  href={LEGIT_SERVICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-1.5 text-sm font-semibold
                             text-(--primary) hover:text-(--accent) transition-colors"
                >
                  Book This Service →
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services