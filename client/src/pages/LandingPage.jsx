import { Link } from 'react-router-dom';
import { ArrowRight, Files, Activity, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../api';
import { motion } from 'framer-motion';

export default function LandingPage() {
  const [stats, setStats] = useState({ totalReports: 0, activeVolunteers: 0 });

  useEffect(() => {
    fetchDashboardStats().then(res => {
      setStats({
        totalReports: res?.data?.statCards?.totalReports || 0,
        activeVolunteers: res?.data?.statCards?.activeVolunteers || 0
      });
    }).catch(err => console.log('Error loading stats', err));
  }, []);

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-20 px-4 bg-white/60 dark:bg-white/5 backdrop-blur-md text-slate-900 dark:text-slate-50 rounded-3xl mt-4 shadow-2xl relative overflow-hidden border border-slate-200 dark:border-white/10">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#6366f1]/20 via-transparent to-transparent pointer-events-none"></div>
        <h1 className="text-5xl md:text-7xl font-serif mb-6 relative z-10 font-bold leading-tight tracking-wide">
          Turning scattered data <br/><span className="text-[#10B981]">into community action.</span>
        </h1>
        <p className="text-xl max-w-2xl mx-auto mb-10 text-slate-700 dark:text-slate-300 relative z-10">
          We use AI to digitise handwritten field reports, prioritise community needs instantly, and intelligently match them with skilled volunteers.
        </p>
        <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }} className="inline-block relative z-10">
          <Link to="/dashboard" className="inline-flex items-center gap-2 bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold py-4 px-8 rounded-full text-lg transition-colors shadow-lg">
            Enter NGO Dashboard <ArrowRight />
          </Link>
        </motion.div>
      </section>

      {/* Live Impact Ticker */}
      <section className="flex justify-center gap-8 text-center flex-wrap">
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white/40 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-slate-300 dark:border-white/20 flex-1 min-w-[200px]">
          <h3 className="text-4xl font-serif text-[#6366f1] mb-2">{stats.totalReports}+</h3>
          <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide pb-1">Surveys Analyzed</p>
        </motion.div>
        <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} className="bg-white/40 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-slate-300 dark:border-white/20 flex-1 min-w-[200px]">
          <h3 className="text-4xl font-serif text-[#10B981] mb-2">{stats.activeVolunteers}</h3>
          <p className="text-slate-500 dark:text-slate-400 font-medium tracking-wide pb-1">Active Volunteers</p>
        </motion.div>
      </section>

      {/* How it Works */}
      <section className="py-12">
        <h2 className="text-3xl font-serif text-center mb-12 text-slate-900 dark:text-slate-50 tracking-wide">How CommunityBridge Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-[#6366f1] rounded-2xl flex items-center justify-center text-white shadow-lg mb-6">
              <Files className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif text-slate-900 dark:text-slate-50">1. Digitize</h3>
            <p className="text-slate-500 dark:text-slate-400">Upload photos of handwritten surveys. Gemini vision automatically extracts location, needs, and scale.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gold rounded-2xl flex items-center justify-center text-white shadow-lg mb-6">
              <Activity className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif text-slate-900 dark:text-slate-50">2. Analyze</h3>
            <p className="text-slate-500 dark:text-slate-400">The AI intelligently categorises issues and calculates a priority score (0-100) based on urgency.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-[#10B981] rounded-2xl flex items-center justify-center text-white shadow-lg mb-6">
              <Users className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif text-slate-900 dark:text-slate-50">3. Match</h3>
            <p className="text-slate-500 dark:text-slate-400">Our engine matches critical tasks with the highest-compatibility volunteers based on skills and location.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
