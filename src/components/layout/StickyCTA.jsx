import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const LEGIT_SERVICE_URL = 'https://your-legit-service-link.com'

function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      // Show after scrolling roughly past the Hero section (~80% of viewport height)
      setVisible(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={LEGIT_SERVICE_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3.5
                     rounded-full font-semibold text-black text-sm
                     bg-(--primary) shadow-[0_4px_25px_var(--primary)]/50
                     hover:brightness-110 transition-all"
        >
          <MessageCircle size={17} />
          Book a Service
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default StickyCTA