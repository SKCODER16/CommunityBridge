import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import StatCard from '../components/StatCard';
import NeedItem from '../components/NeedItem';
import { fetchDashboardStats, fetchSurveys } from '../api';
import { AlertCircle, Map } from 'lucide-react';
import { motion } from 'framer-motion';
import IndiaMap from '../components/IndiaMap';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [urgentNeeds, setUrgentNeeds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchDashboardStats(), fetchSurveys()])
      .then(([statsRes, surveysRes]) => {
        setStats(statsRes.data);
        const sorted = (surveysRes.data || []).sort((a,b) => (b?.priority_score || 0) - (a?.priority_score || 0)).slice(0, 5);
        setUrgentNeeds(sorted);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500 font-medium tracking-widest animate-pulse">LOADING BRAIN...</div>;
  if (!stats) return <div className="text-center py-20 text-accent font-medium">Failed to load data. Ensure backend is running.</div>;

  const { statCards, categoryData, recentAlerts } = stats;

  const getBarColor = (index) => {
    const colors = ['#0f3460', '#e94560', '#f5a623', '#27ae60', '#1a1a2e'];
    return colors[index % colors.length];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial={{opacity: 0}}
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2 tracking-wide">NGO Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time overview of community needs & volunteer allocation.</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Reports" value={statCards?.totalReports || 0} colorClass="teal" />
        <StatCard title="Critical Needs" value={statCards?.criticalNeeds || 0} colorClass="accent" />
        <StatCard title="Active Volunteers" value={statCards?.activeVolunteers || 0} colorClass="green" />
        <StatCard title="Match Rate" value={`${statCards?.matchRate || 0}%`} colorClass="gold" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Urgent Needs List */}
        <motion.div variants={itemVariants} className="lg:col-span-1 bg-white/40 dark:bg-white/10 backdrop-blur-xl dark:backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20 flex flex-col h-[400px]">
          <h2 className="text-xl font-serif flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-white/10 pb-3 text-slate-900 dark:text-slate-50">
            <AlertCircle className="w-5 h-5 text-accent animate-pulse" />
            Urgent Needs
          </h2>
          <div className="flex-1 overflow-y-auto pr-2 space-y-1">
            {urgentNeeds?.length > 0 ? (
              urgentNeeds?.map(need => <NeedItem key={need?.id} item={need} />)
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm italic">No urgent needs reported.</p>
            )}
          </div>
        </motion.div>

        {/* Needs by Category Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white/40 dark:bg-white/10 backdrop-blur-xl dark:backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20 h-[400px] flex flex-col">
          <h2 className="text-xl font-serif mb-6 text-slate-900 dark:text-slate-50">Needs by Category</h2>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{ fill: '#94a3b8', fontSize: 14 }} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'rgba(15,23,42,0.9)', color: '#fff', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={24} animationDuration={1500} animationEasing="ease-out">
                  {categoryData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(index)} className="shimmer-effect" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Map Placeholder & Feed */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
         <div className="bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-xl dark:backdrop-blur-md text-slate-900 dark:text-slate-50 rounded-2xl p-6 shadow-md border border-slate-200 dark:border-white/20 flex flex-col min-h-[350px] relative overflow-hidden group">
            <h3 className="font-serif text-xl relative z-20 flex justify-between w-full">
              Urgent Needs Heatmap
              <span className="text-xs font-sans tracking-widest text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded">LIVE</span>
            </h3>
            
            <div className="absolute inset-0 top-12 bottom-0 flex justify-center items-center pointer-events-none p-4">
              <IndiaMap />
            </div>
            
            {/* Heatpoints - Re-aligned for the new accurate India Map, clustering around Maharashtra/Pune */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
              {/* Critical - Pune Area */}
              <motion.div animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-[58%] left-[32%] w-3 h-3 bg-[#E11D48] rounded-full"></motion.div>
              <div className="absolute top-[58%] left-[32%] w-3 h-3 bg-[#E11D48] rounded-full shadow-[0_0_15px_#E11D48]"></div>

              {/* Critical - Dhankawadi Area */}
              <motion.div animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }} className="absolute top-[62%] left-[28%] w-3 h-3 bg-[#E11D48] rounded-full"></motion.div>
              <div className="absolute top-[62%] left-[28%] w-3 h-3 bg-[#E11D48] rounded-full shadow-[0_0_15px_#E11D48]"></div>

              {/* High/Medium - Hinjewadi Area */}
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.2, 0.8] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="absolute top-[55%] left-[30%] w-3 h-3 bg-[#F59E0B] rounded-full"></motion.div>
              <div className="absolute top-[55%] left-[30%] w-3 h-3 bg-[#F59E0B] rounded-full shadow-[0_0_15px_#F59E0B]"></div>

              {/* Resolved - Viman Nagar & Central */}
              <div className="absolute top-[60%] left-[38%] w-2.5 h-2.5 bg-[#10B981] rounded-full shadow-[0_0_10px_#10B981]"></div>
              <div className="absolute top-[45%] left-[42%] w-2.5 h-2.5 bg-[#10B981] rounded-full shadow-[0_0_10px_#10B981]"></div>
            </div>

            {/* Glassmorphic Legend */}
            <div className="absolute bottom-4 left-4 bg-white/60 dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 p-3 rounded-xl z-20 text-xs space-y-2 shadow-lg">
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#E11D48] shadow-[0_0_5px_#E11D48]"></div><span className="text-slate-700 dark:text-slate-300">Critical (90+)</span></div>
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#F59E0B] shadow-[0_0_5px_#F59E0B]"></div><span className="text-slate-700 dark:text-slate-300">High/Medium (60-89)</span></div>
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_5px_#10B981]"></div><span className="text-slate-700 dark:text-slate-300">Resolved</span></div>
            </div>
         </div>

         <div className="bg-white/40 dark:bg-white/10 backdrop-blur-xl dark:backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20">
           <h3 className="font-serif text-xl mb-4 text-slate-900 dark:text-slate-50 border-b border-slate-200 dark:border-white/10 pb-2 tracking-wide">Recent System Alerts</h3>
           <div className="space-y-3">
             {recentAlerts?.length > 0 ? recentAlerts?.map((alert, i) => (
               <motion.div 
                 key={i} 
                 initial={{ opacity: 0, x: -20 }} 
                 animate={{ opacity: 1, x: 0 }} 
                 transition={{ delay: 0.5 + (i * 0.1) }}
                 className="flex gap-3 text-sm hover:bg-slate-50 dark:hover:bg-white/5 p-2 rounded-lg transition-colors cursor-default"
               >
                 <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0 animate-pulse-dot"></div>
                 <p className="text-slate-600 dark:text-slate-300">{alert}</p>
               </motion.div>
             )) : (
               <p className="text-sm text-slate-500 dark:text-slate-400 italic">No recent alerts.</p>
             )}
           </div>
         </div>
      </motion.div>
    </motion.div>
  );
}
