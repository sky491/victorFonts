import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import { LEGIT_SERVICE_URL } from '../data/services'

function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: 'var(--bg)' }}>
        <h1 className="text-2xl font-bold text-(--text) mb-4">Project Not Found</h1>
        <Link to="/" className="text-(--primary) hover:text-(--accent) transition-colors">
          ← Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-3xl mx-auto">
        <Link
          to="/#portfolio"
          className="inline-flex items-center gap-2 text-sm text-(--text)/60 hover:text-(--primary) transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="text-sm font-semibold uppercase tracking-wider text-(--primary)">
            {project.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-6 text-(--text)">
            {project.title}
          </h1>

          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-2xl border border-(--primary)/15 mb-8"
          />

          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-(--primary)/25 text-(--text)/60">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-(--text)/75 leading-relaxed mb-10">{project.fullDescription}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="p-6 rounded-xl border border-(--primary)/15" style={{ background: 'var(--bg-secondary)' }}>
              <h3 className="font-bold text-(--accent) mb-2 text-sm uppercase tracking-wide">The Challenge</h3>
              <p className="text-sm text-(--text)/65 leading-relaxed">{project.challenge}</p>
            </div>
            <div className="p-6 rounded-xl border border-(--primary)/15" style={{ background: 'var(--bg-secondary)' }}>
              <h3 className="font-bold text-(--primary) mb-2 text-sm uppercase tracking-wide">The Solution</h3>
              <p className="text-sm text-(--text)/65 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="font-bold text-(--text) mb-4">Results</h3>
            <ul className="space-y-2">
              {project.results.map((r) => (
                <li key={r} className="text-sm text-(--text)/70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          
          <a  href={LEGIT_SERVICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-black bg-(--primary) hover:brightness-110 transition"
          >
            Start a Similar Project <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </div>
  )
}

export default ProjectDetail