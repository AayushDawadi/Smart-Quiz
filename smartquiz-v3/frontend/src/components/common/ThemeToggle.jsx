import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      className={`relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200
        hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400
        hover:text-slate-700 dark:hover:text-slate-200 ${className}`}
      aria-label="Toggle theme"
    >
      {theme === 'dark'
        ? <Sun className="w-5 h-5 text-amber-400" />
        : <Moon className="w-5 h-5 text-slate-500" />
      }
    </button>
  )
}
