import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          />

          {/* Drawer — slides in from LEFT */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="fixed top-0 left-0 h-full w-[80%] max-w-xs z-50
                       bg-(--bg-secondary) border-r border-(--primary)/30
                       shadow-[0_0_40px_var(--accent)] flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-(--primary)/20">
              <span className="font-bold text-lg text-(--primary) tracking-wide">
                MENU
              </span>
              <button onClick={onClose} aria-label="Close menu">
                <X size={22} color="var(--text)" />
              </button>
            </div>

            <nav className="flex flex-col p-6 gap-2">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="relative py-3 text-lg text-(--text) font-medium
                             hover:text-(--primary) transition-colors
                             border-b border-(--primary)/10"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto p-6">
              <a
                href="#contact"
                onClick={onClose}
                className="block text-center py-3 rounded-full font-semibold
                           bg-(--accent) text-white shadow-lg
                           hover:brightness-110 transition"
              >
                Book a Service
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu