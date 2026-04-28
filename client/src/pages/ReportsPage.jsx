import { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../components/StatCard';
import { motion } from 'framer-motion';

export default function ReportsPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchDashboardStats().then(res => setStats(res.data)).catch(console.error);
  }, []);

  if (!stats) return <div className="text-center py-20 text-slate-500 dark:text-slate-400">Loading metrics...</div>;

  // Mock trend data, ideally comes from backend via stats API aggregating over months
  const trendData = [
    { month: 'Jan', submitted: 10, resolved: 8 },
    { month: 'Feb', submitted: 15, resolved: 12 },
    { month: 'Mar', submitted: 25, resolved: 18 },
    { month: 'Apr', submitted: Number(stats.statCards.totalReports), resolved: Math.floor(stats.statCards.totalReports * 0.7) },
  ];

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-8">
      <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2 tracking-wide">Impact Reports</h1>
      <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Overview of program effectiveness, volunteer engagement, and NGO partnerships.</p>

      <div className="grid md:grid-cols-3 gap-6">
         <StatCard title="Total People Served (Est)" value={stats.statCards.totalReports * 45} colorClass="teal" subtitle="+12% from last month" />
         <StatCard title="Est. Volunteer Hours" value={stats.statCards.activeVolunteers * 12} colorClass="gold" subtitle="Active weekly equivalent" />
         <StatCard title="Wards Covered" value={"8"} colorClass="accent" subtitle="Across 2 major sectors" />
      </div>

      <div className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-slate-300 dark:border-white/20">
         <h2 className="text-xl font-serif mb-6 text-slate-900 dark:text-slate-50">Monthly Case Resolutions</h2>
         <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                 <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'rgba(15,23,42,0.9)', color: '#fff', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }} />
                 <Bar dataKey="submitted" fill="#6366f1" radius={[4, 4, 0, 0]} name="Reports Submitted" />
                 <Bar dataKey="resolved" fill="#10B981" radius={[4, 4, 0, 0]} name="Tasks Resolved" />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>
    </motion.div>
  );
}
