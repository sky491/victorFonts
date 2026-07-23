import { motion } from 'framer-motion'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const techCategories = [
  {
    label: 'Frontend',
    tools: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    speed: 15,
  },
  {
    label: 'Backend',
    tools: ['Node.js', 'Express', 'REST APIs', 'Webhooks'],
    speed: 25,
  },
  {
    label: 'Database',
    tools: ['MongoDB', 'PostgreSQL', 'Firebase'],
    speed: 15,
  },
  {
    label: 'Payments & Infra',
    tools: ['Stripe', 'Cloudinary', 'Vercel', 'Git'],
    speed: 25,
  },
]

function TechStack() {
  return (
    <section className="relative py-24 px-6" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            My Toolkit
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-(--text)">
            Built With the Right Tools
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {techCategories.map((category, i) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 rounded-2xl border border-(--primary)/15"
              style={{ background: 'var(--bg)' }}
            >
              <ParallaxWrapper speed={category.speed}>
                <div
                  className="w-10 h-1 rounded-full mb-4"
                  style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
                />
              </ParallaxWrapper>

              <h3 className="text-sm font-bold uppercase tracking-wider text-(--accent) mb-4">
                {category.label}
              </h3>

              <ul className="space-y-2.5">
                {category.tools.map((tool) => (
                  <li
                    key={tool}
                    className="text-sm text-(--text)/75 flex items-center gap-2"
                  >
                    <span
                      className="w-1 h-1 rounded-full shrink-0"
                      style={{ background: 'var(--primary)' }}
                    />
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack