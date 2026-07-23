import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Flame } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

const themeConfig = {
  light: { icon: Sun, label: 'Light' },
  dark: { icon: Moon, label: 'Dark' },
  blood: { icon: Flame, label: 'Blood' },
}

function ThemeToggle() {
  const { theme, cycleTheme } = useTheme()
  const CurrentIcon = themeConfig[theme].icon

  return (
    <button
      onClick={cycleTheme}
      className="relative w-11 h-11 rounded-full flex items-center justify-center
                 border border-(--primary)/40 bg-(--bg-secondary)/60
                 backdrop-blur-md overflow-hidden group"
      aria-label={`Switch theme, current: ${themeConfig[theme].label}`}
    >
      <span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100
                   transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle, var(--accent) 0%, transparent 70%)`,
          filter: 'blur(8px)',
        }}
      />
      <AnimatePresence mode="wait">
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="relative z-10"
        >
          <CurrentIcon size={18} strokeWidth={2} color="var(--primary)" />
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default ThemeToggle