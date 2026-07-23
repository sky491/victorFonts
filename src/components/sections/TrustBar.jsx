import { motion } from 'framer-motion'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const stats = [
  { value: '20+', label: 'Projects Delivered', speed: 20 },
  { value: '3', label: 'Specialties: Booking · E-commerce · SaaS', speed: 35 },
  { value: '100%', label: 'Client-Focused Builds', speed: 20 },
]

const techStack = [
  'React', 'Node.js', 'Next.js', 'MongoDB', 'PostgreSQL', 'Stripe', 'Tailwind CSS',
]

function TrustBar() {
  return (
    <section className="relative py-10 border-y border-(--primary)/15" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, i) => (
            <ParallaxWrapper key={stat.label} speed={stat.speed}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-(--primary)">{stat.value}</div>
                <div className="text-sm text-(--text)/60 mt-1">{stat.label}</div>
              </motion.div>
            </ParallaxWrapper>
          ))}
        </div>

        {/* Tech stack marquee-style row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 border-t border-(--primary)/10">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-sm font-medium tracking-wide text-(--text)/50 hover:text-(--accent) transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustBar