import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Wrap any section content to give it a subtle parallax rise/fade as it
 * enters the viewport. `speed` controls intensity (try 30–80).
 */
function ParallaxWrapper({ children, speed = 50, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

export default ParallaxWrapper