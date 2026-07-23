import { useState, useEffect } from 'react'
import { Menu } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import MobileMenu from './MobileMenu'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-30 transition-all duration-300
          ${scrolled
            ? 'bg-(--bg)/80 backdrop-blur-md border-b border-(--primary)/20 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.12)]'
            : 'bg-transparent py-5'}`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <a href="#hero" className="font-bold text-xl tracking-wide text-(--text) transition-colors duration-300">
            Victor<span className="text-(--primary)">Fonts</span>
            <span className="text-(--accent)">.</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative px-2 py-2 text-sm font-medium text-(--text) transition-colors duration-300 hover:text-(--primary)"
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-0.5 w-0 bg-(--accent) transition-all duration-300 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          {/* Right side: theme toggle + CTA + hamburger */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <a
              href="#contact"
              className="hidden rounded-full bg-(--primary) px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110 md:inline-block"
            >
              Book a Service
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-(--primary)/40 transition hover:bg-(--primary)/10 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} style={{ color: 'var(--primary)' }} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export default Navbar