import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageCircle, ArrowRight } from 'lucide-react'
import ParallaxWrapper from '../ui/ParallaxWrapper'

const LEGIT_SERVICE_URL = import.meta.env.VITE_LEGIT_SERVICE_URL || 'https://your-legit-service-link.com'
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'you@example.com'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative py-24 px-6" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: primary CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-(--primary)">
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-6 text-(--text)">
            Start Your Project
          </h2>
          <p className="text-(--text)/70 leading-relaxed mb-8">
            The fastest way to get moving is to book a call directly through
            my service page. Prefer to message first? Use the form or reach
            out by email.
          </p>

          <div className="space-y-4">
            
            <a  href={LEGIT_SERVICE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-5 rounded-xl border border-(--primary)/30
                         hover:border-(--primary) transition group"
              style={{ background: 'var(--bg-secondary)' }}
            >
              <ParallaxWrapper speed={15}>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--primary)', opacity: 0.15 }}
                  >
                    <MessageCircle size={18} color="var(--primary)" />
                  </div>
                  <div>
                    <div className="font-semibold text-(--text)">Book a Service Call</div>
                    <div className="text-xs text-(--text)/50">Fastest way to get started</div>
                  </div>
                </div>
              </ParallaxWrapper>
              <ArrowRight
                size={18}
                color="var(--accent)"
                className="group-hover:translate-x-1 transition-transform shrink-0"
              />
            </a>

            
            <a  href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-3 p-5 rounded-xl border border-(--primary)/15
                         hover:border-(--primary)/40 transition"
              style={{ background: 'var(--bg-secondary)' }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--accent)', opacity: 0.15 }}
              >
                <Mail size={18} color="var(--accent)" />
              </div>
              <div>
                <div className="font-semibold text-(--text)">Email Me</div>
                <div className="text-xs text-(--text)/50">{CONTACT_EMAIL}</div>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right: lightweight form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-7 rounded-2xl border border-(--primary)/15"
          style={{ background: 'var(--bg-secondary)' }}
        >
          {status === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                style={{ background: 'var(--primary)', opacity: 0.15 }}
              >
                <Mail size={24} color="var(--primary)" />
              </div>
              <h3 className="font-bold text-(--text) mb-2">Message Sent</h3>
              <p className="text-sm text-(--text)/60">
                Thanks for reaching out — I'll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-(--text)/60 mb-1.5 block">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-(--primary)/20
                             bg-(--bg) text-(--text) text-sm
                             focus:outline-none focus:border-(--primary) transition"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-(--text)/60 mb-1.5 block">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-(--primary)/20
                             bg-(--bg) text-(--text) text-sm
                             focus:outline-none focus:border-(--primary) transition"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-(--text)/60 mb-1.5 block">
                  What do you need built?
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-(--primary)/20
                             bg-(--bg) text-(--text) text-sm resize-none
                             focus:outline-none focus:border-(--primary) transition"
                  placeholder="Tell me a bit about your project..."
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-(--accent)">
                  Something went wrong — please try again or email me directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3 rounded-lg font-semibold text-black
                           bg-(--primary) hover:brightness-110 transition disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

export default Contact