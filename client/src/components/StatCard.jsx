import { motion } from 'framer-motion';

export default function StatCard({ title, value, subtitle, colorClass }) {

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-300 dark:border-white/20 relative overflow-hidden group hover:shadow-xl hover:shadow-${colorClass}/20 transition-all cursor-pointer`}
    >
      {/* Animated gradient ring on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl"></div>
      
      <div className={`absolute top-0 right-0 w-24 h-24 bg-${colorClass || 'teal'} opacity-5 rounded-bl-full -mr-4 -mt-4 transition-transform duration-500 group-hover:scale-125`}></div>
      <h3 className="text-slate-700 dark:text-slate-300 font-medium tracking-wide mb-1 flex items-center justify-between relative z-10">
        {title}
      </h3>
      <div className={`text-4xl font-serif text-${colorClass || 'slate-50'} mb-2 relative z-10 font-bold`}>
        {value}
      </div>
      {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 relative z-10">{subtitle}</p>}
    </motion.div>
  );
}
