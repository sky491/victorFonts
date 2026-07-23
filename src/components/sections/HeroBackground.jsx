import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'

const nodes = [
  { top: '15%', left: '10%', delay: 0 },
  { top: '25%', left: '80%', delay: 0.6 },
  { top: '65%', left: '20%', delay: 1.2 },
  { top: '75%', left: '70%', delay: 0.3 },
  { top: '45%', left: '50%', delay: 0.9 },
  { top: '85%', left: '40%', delay: 1.5 },
]

function HeroBackground() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Layers move at different speeds as user scrolls past the Hero
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const blob1Y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const blob2Y = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const fadeOut = useTransform(scrollYProgress, [0, 1], [1, 0.2])

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, var(--primary) 0%, transparent 40%), radial-gradient(ellipse at 80% 80%, var(--accent) 0%, transparent 45%)',
          opacity: 0.12,
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px),
                             linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          animation: 'grid-move 8s linear infinite',
          y: gridY,
        }}
      />

      <motion.div
        className="absolute w-100 h-100 rounded-full blur-[100px]"
        style={{
          background: 'var(--primary)',
          opacity: 0.18,
          top: '10%',
          left: '5%',
          animation: 'blob-float-1 12s ease-in-out infinite',
          y: blob1Y,
        }}
      />
      <motion.div
        className="absolute w-85.7 h-85.7 rounded-full blur-[100px]"
        style={{
          background: 'var(--accent)',
          opacity: 0.16,
          bottom: '5%',
          right: '10%',
          animation: 'blob-float-2 14s ease-in-out infinite',
          y: blob2Y,
        }}
      />

      <motion.div style={{ opacity: fadeOut }}>
        {nodes.map((node, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              top: node.top,
              left: node.left,
              background: 'var(--primary)',
              boxShadow: '0 0 12px var(--primary), 0 0 24px var(--accent)',
              animation: `node-pulse 3s ease-in-out infinite`,
              animationDelay: `${node.delay}s`,
            }}
          />
        ))}
      </motion.div>

      <div
        className="absolute bottom-0 left-0 w-full h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />
    </div>
  )
}

export default HeroBackground