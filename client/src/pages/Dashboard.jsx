import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import StatCard from '../components/StatCard';
import NeedItem from '../components/NeedItem';
import api from '../api';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import IndiaMap from '../components/IndiaMap';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [urgentNeeds, setUrgentNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = () => {
    setLoading(true);
    setError(null);

    // Parallel fetch for speed
    Promise.all([
      api.get('/stats'),
      api.get('/surveys')
    ])
      .then(([statsRes, surveysRes]) => {
        setStats(statsRes.data);
        const sorted = (surveysRes.data || [])
          .sort((a, b) => (b?.priority_score || 0) - (a?.priority_score || 0))
          .slice(0, 5);
        setUrgentNeeds(sorted);
      })
      .catch((err) => {
        console.error("Dashboard Fetch Error:", err);
        setError("The 'Brain' is still waking up. Render free-tier servers take ~40s to boot.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Loading Screen (The "Waking Up" message)
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
        <div className="text-center">
          <p className="text-slate-400 font-mono tracking-widest animate-pulse">WAKING UP THE BRAIN...</p>
          <p className="text-xs text-slate-500 mt-2 italic">(Render services sleep after 15 mins. Please wait ~30s)</p>
        </div>
      </div>
    );
  }

  // Error Screen with Retry Button
  if (error || !stats) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-6">
        <div className="bg-red-500/10 p-4 rounded-full">
          <AlertCircle className="w-12 h-12 text-red-500" />
        </div>
        <div className="text-center max-w-md">
          <h2 className="text-xl font-serif text-slate-900 dark:text-slate-50 mb-2">Connection Timeout</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{error || "Backend is currently unreachable."}</p>
          <button
            onClick={fetchDashboardData}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-all shadow-lg mx-auto"
          >
            <RefreshCw className="w-4 h-4" />
            Try Reconnecting
          </button>
        </div>
      </div>
    );
  }

  const { statCards, categoryData = [], recentAlerts = [] } = stats;

  const getBarColor = (index) => {
    const colors = ['#6366f1', '#e94560', '#f5a623', '#10B981', '#8b5cf6'];
    return colors[index % colors.length];
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2 tracking-wide">NGO Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Real-time overview of community needs & volunteer allocation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Reports" value={statCards?.totalReports || 0} colorClass="teal" />
        <StatCard title="Critical Needs" value={statCards?.criticalNeeds || 0} colorClass="accent" />
        <StatCard title="Active Volunteers" value={statCards?.activeVolunteers || 0} colorClass="green" />
        <StatCard title="Match Rate" value={`${statCards?.matchRate || 0}%`} colorClass="gold" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Urgent Needs List */}
        <div className="lg:col-span-1 bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20 flex flex-col h-[400px]">
          <h2 className="text-xl font-serif flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-white/10 pb-3 text-slate-900 dark:text-slate-50">
            <AlertCircle className="w-5 h-5 text-red-500 animate-pulse" />
            Urgent Needs
          </h2>
          <div className="flex-1 overflow-y-auto pr-2 space-y-1">
            {urgentNeeds?.length > 0 ? (
              urgentNeeds.map(need => <NeedItem key={need?.id} item={need} />)
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm italic">No urgent needs reported.</p>
            )}
          </div>
        </div>

        {/* Needs by Category Chart */}
        <div className="lg:col-span-2 bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20 h-[400px] flex flex-col">
          <h2 className="text-xl font-serif mb-6 text-slate-900 dark:text-slate-50">Needs by Category</h2>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{ fill: '#94a3b8', fontSize: 14 }} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'rgba(15,23,42,0.9)', color: '#fff', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={24}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getBarColor(index)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md rounded-2xl p-6 shadow-md border border-slate-200 dark:border-white/20 flex flex-col min-h-[350px] relative overflow-hidden">
          <h3 className="font-serif text-xl flex justify-between w-full">
            Urgent Needs Heatmap
            <span className="text-xs font-sans tracking-widest text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded">LIVE</span>
          </h3>

          <div className="absolute inset-0 top-12 bottom-0 flex justify-center items-center p-4">
            <IndiaMap />
          </div>

          {/* Pulsing Heatpoints */}
          <div className="absolute inset-0 pointer-events-none z-50">
            <motion.div animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute top-[65%] left-[35%] w-3 h-3 bg-[#E11D48] rounded-full shadow-[0_0_15px_#E11D48]"></motion.div>
            <motion.div animate={{ scale: [1, 2, 1], opacity: [0.8, 0, 0.8] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }} className="absolute top-[66%] left-[34%] w-3 h-3 bg-[#E11D48] rounded-full shadow-[0_0_15px_#E11D48]"></motion.div>
            <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.2, 0.8] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="absolute top-[58%] left-[38%] w-3 h-3 bg-[#F59E0B] rounded-full shadow-[0_0_15px_#F59E0B]"></motion.div>
          </div>

          <div className="absolute bottom-4 left-4 bg-white/60 dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 p-3 rounded-xl z-20 text-xs space-y-2">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#E11D48]"></div><span>Critical (90+)</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div><span>High/Medium</span></div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#10B981]"></div><span>Resolved</span></div>
          </div>
        </div>

        <div className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-white/20">
          <h3 className="font-serif text-xl mb-4 border-b border-slate-200 dark:border-white/10 pb-2 tracking-wide text-slate-900 dark:text-slate-50">Recent System Alerts</h3>
          <div className="space-y-3">
            {recentAlerts?.length > 0 ? recentAlerts.map((alert, i) => (
              <div key={i} className="flex gap-3 text-sm p-2 rounded-lg transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-1.5 shrink-0 animate-pulse"></div>
                <p className="text-slate-600 dark:text-slate-300">{alert}</p>
              </div>
            )) : (
              <p className="text-sm text-slate-500 dark:text-slate-400 italic">No recent alerts.</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}