import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const duration = 2400 // total loader time in ms
    const interval = 30
    const step = 100 / (duration / interval)

    const counter = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step
        if (next >= 100) {
          clearInterval(counter)
          setTimeout(() => {
            setVisible(false)
            setTimeout(onComplete, 600) // wait for exit animation
          }, 200)
          return 100
        }
        return next
      })
    }, interval)

    return () => clearInterval(counter)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'var(--bg)' }}
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px),
                                 linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
              animation: 'grid-move 6s linear infinite',
            }}
          />

          {/* Scanning line */}
          <div
            className="absolute left-0 w-full h-0.75"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--accent), var(--primary), transparent)',
              boxShadow: '0 0 20px var(--accent)',
              animation: 'loader-scan 2.4s linear infinite',
            }}
          />

          {/* Radiating pulse rings behind logo */}
          <div className="absolute w-40 h-40 rounded-full border" style={{ borderColor: 'var(--primary)', animation: 'loader-pulse-ring 2s ease-out infinite' }} />
          <div className="absolute w-40 h-40 rounded-full border" style={{ borderColor: 'var(--accent)', animation: 'loader-pulse-ring 2s ease-out infinite 0.6s' }} />

          {/* Logo with glitch flicker */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 text-center"
          >
            <h1
              className="text-4xl md:text-6xl font-bold tracking-widest mb-6"
              style={{ animation: 'loader-glitch 4s infinite', color: 'var(--text)' }}
            >
              VICTOR<span style={{ color: 'var(--primary)' }}>FONTS</span>
              <span style={{ color: 'var(--accent)' }}>.</span>
            </h1>

            {/* Progress bar */}
            <div className="w-64 md:w-80 h-0.75 rounded-full overflow-hidden mx-auto" style={{ background: 'var(--bg-secondary)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))', width: `${progress}%` }}
              />
            </div>

            {/* Percentage + status text */}
            <div className="flex items-center justify-between w-64 md:w-80 mx-auto mt-3">
              <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text)', opacity: 0.5 }}>
                Initializing
              </span>
              <span className="text-xs font-bold tabular-nums" style={{ color: 'var(--primary)' }}>
                {Math.floor(progress)}%
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Loader