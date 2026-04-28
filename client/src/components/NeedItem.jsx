import { motion } from 'framer-motion';

export default function NeedItem({ item }) {
  const isCritical = item.urgency === 'critical';
  const color = isCritical ? 'bg-accent' : item.urgency === 'high' ? 'bg-gold' : item.urgency === 'low' ? 'bg-green' : 'bg-teal';

  return (
    <div className="relative flex items-center gap-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors px-2 rounded-lg -mx-2 overflow-hidden group">
      {/* Slide in background highlight on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal/5 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"></div>

      <div className={`w-3 h-3 rounded-full ${color} shadow-md shrink-0 animate-pulse-dot relative z-10`}></div>
      <div className="flex-1 min-w-0 relative z-10">
        <div className="flex justify-between items-center mb-1">
          <p className="font-semibold text-ink truncate group-hover:text-teal transition-colors duration-300">{item.category} in {item.area}</p>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 uppercase tracking-wider shadow-sm">
            {item.priority_score} PTS
          </span>
        </div>
        <p className="text-sm text-gray-500 truncate">{item.summary}</p>
        
        <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2 overflow-hidden shadow-inner">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(item.priority_score, 100)}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className={`${color} h-1.5 rounded-full shimmer-effect`} 
          ></motion.div>
        </div>
      </div>
    </div>
  );
}
