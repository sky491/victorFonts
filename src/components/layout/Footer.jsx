import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { Mail } from 'lucide-react' // keep Mail from lucide since that one works fine

const LEGIT_SERVICE_URL = 'https://your-legit-service-link.com'
const CONTACT_EMAIL = 'you@example.com'

const links = {
  Navigate: [
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
  ],
  Services: [
    { label: 'Booking Systems', href: '#services' },
    { label: 'E-commerce', href: '#services' },
    { label: 'SaaS Software', href: '#services' },
  ],
}

const socials = [
  { icon: FaGithub, href: 'https://github.com/sky491', label: 'GitHub' },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
  { icon: FaXTwitter, href: 'https://twitter.com/yourusername', label: 'Twitter' },
  { icon: Mail, href: `mailto:${CONTACT_EMAIL}`, label: 'Email' },
]

function Footer() {
  return (
    <footer
      className="relative pt-16 pb-8 px-6 border-t border-(--primary)/15"
      style={{ background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand + CTA */}
          <div className="md:col-span-2">
            <a href="#hero" className="font-bold text-xl tracking-wide text-(--text) inline-block mb-4">
              Victor<span className="text-(--primary)">Fonts</span>
              <span className="text-(--accent)">.</span>
            </a>
            <p className="text-sm text-(--text)/60 leading-relaxed mb-6 max-w-sm">
              Software engineer and web developer building booking systems,
              e-commerce stores, and SaaS products that get real results.
            </p>
            
            <a  href={LEGIT_SERVICE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2.5 rounded-full text-sm font-semibold
                         bg-(--primary) text-black hover:brightness-110 transition"
            >
              Book a Service →
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-sm font-bold text-(--text) mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    
                    <a  href={item.href}
                      className="text-sm text-(--text)/60 hover:text-(--primary) transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-(--primary)/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-(--text)/40">
            © {new Date().getFullYear()} Victor Fonts. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon
              return (
                
                <a  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center
                             border border-(--primary)/20 hover:border-(--primary)
                             hover:text-(--primary) text-(--text)/50 transition-colors"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer