import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ParallaxWrapper from '../ui/ParallaxWrapper'
import { projects } from '../../data/projects'

function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-(--text)">
            Real Projects, Real Results
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group relative block rounded-2xl overflow-hidden border border-(--primary)/15
                           hover:border-(--primary)/50 transition-all duration-300"
                style={{ background: 'var(--bg-secondary)' }}
              >
                <ParallaxWrapper speed={project.speed}>
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category} project screenshot`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(to top, var(--bg-secondary) 0%, transparent 40%)',
                        opacity: 0.6,
                      }}
                    />
                  </div>
                </ParallaxWrapper>

                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2 text-(--text) flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight
                      size={18}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      color="var(--accent)"
                    />
                  </h3>
                  <p className="text-sm text-(--text)/65 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full border border-(--primary)/25 text-(--text)/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio