import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  const getNavClass = ({ isActive }) => 
    `relative px-4 py-2 rounded-md font-medium transition-colors group ${
      isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
    }`;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="backdrop-blur-md bg-white/40 dark:bg-white/5 text-slate-900 dark:text-slate-50 sticky top-0 z-50 border-b border-slate-200 dark:border-white/10 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-3 transition-colors group relative">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1] to-[#10B981] blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-full"></div>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]">
                <defs>
                  <linearGradient id="bridgeGradient" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" />
                    <stop offset="1" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <path d="M4 28 C 4 12, 28 12, 28 28" stroke="url(#bridgeGradient)" strokeWidth="4" strokeLinecap="round" />
                <path d="M10 28 C 10 18, 22 18, 22 28" stroke="url(#bridgeGradient)" strokeWidth="4" strokeLinecap="round" />
                <circle cx="16" cy="12" r="3" fill="#10B981" className="animate-pulse" />
              </svg>
            </motion.div>
            <span className="text-2xl text-slate-900 dark:text-white">
              <span className="font-serif">Community</span>
              <span className="font-sans font-light">Bridge</span>
            </span>
          </NavLink>
          <div className="hidden md:flex space-x-2">
            <NavLink to="/dashboard" className={getNavClass}>
              {({ isActive }) => (
                <>Dashboard {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#6366f1] rounded-full"></span>}</>
              )}
            </NavLink>
            <NavLink to="/surveys" className={getNavClass}>
               {({ isActive }) => (
                <>Ingest Needs {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#6366f1] rounded-full"></span>}</>
              )}
            </NavLink>
            <NavLink to="/volunteers" className={getNavClass}>
               {({ isActive }) => (
                <>Volunteers {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#6366f1] rounded-full"></span>}</>
              )}
            </NavLink>
            <NavLink to="/matching" className={getNavClass}>
               {({ isActive }) => (
                <>AI Match {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#6366f1] rounded-full"></span>}</>
              )}
            </NavLink>
            <NavLink to="/reports" className={getNavClass}>
               {({ isActive }) => (
                <>Reports {isActive && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#6366f1] rounded-full"></span>}</>
              )}
            </NavLink>
          </div>
          <div className="flex items-center ml-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <motion.div initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
                  <Sun className="w-5 h-5 text-gold" />
                </motion.div>
              ) : (
                <motion.div initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 10 }}>
                  <Moon className="w-5 h-5 text-slate-700" />
                </motion.div>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
