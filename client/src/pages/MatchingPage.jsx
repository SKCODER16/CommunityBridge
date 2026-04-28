import { useState, useEffect } from 'react';
import api from '../api';
import { Sparkles, Target, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MatchingPage() {
  const [surveys, setSurveys] = useState([]);
  const [selectedSurvey, setSelectedSurvey] = useState('');
  const [volNeeded, setVolNeeded] = useState(3);
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(false);
  const [assigned, setAssigned] = useState({});

  useEffect(() => {
    api.get('/surveys').then(res => setSurveys(res.data.filter(s => s.status !== 'resolved'))).catch(console.error);
  }, []);

  const handleMatch = async () => {
    if(!selectedSurvey) return alert('Select a community need first');
    setLoading(true);
    setMatches(null);
    setAssigned({});
    try {
      const res = await api.post('/match', { survey_id: selectedSurvey, volunteers_needed: volNeeded });
      setMatches(res.data.results);
    } catch (err) {
      console.error(err);
      alert('Error running match');
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = (index) => {
    setAssigned(prev => ({...prev, [index]: true}));
  };

  const listVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200 } }
  };

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-8 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2 tracking-wide">Smart Matcher</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Leverage Gemini's reasoning to find the perfect volunteers for exact community needs based on location, skills, and availability.</p>
      </div>

      <div className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-3xl shadow-lg border border-slate-300 dark:border-white/20 p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#6366f1]/10 rounded-full blur-3xl pointer-events-none transition-transform duration-1000 group-hover:scale-150"></div>

        <div className="flex-1 w-full relative z-10">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Select Community Need</label>
          <select value={selectedSurvey} onChange={e=>setSelectedSurvey(e.target.value)} className="w-full text-base border-2 border-slate-300 dark:border-white/20 rounded-xl p-4 outline-none focus:border-[#6366f1] bg-white/60 dark:bg-white/5 text-white transition-colors [&>option]:bg-slate-800">
            <option value="">-- Choose a pending survey report --</option>
            {surveys?.map(s => (
               <option key={s?.id} value={s?.id}>{s?.category} in {s?.area} ({s?.urgency?.toUpperCase()}) - {s?.summary}</option>
            ))}
          </select>
        </div>
        
        <div className="w-32 shrink-0 relative z-10">
           <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Vols Needed</label>
           <input type="number" min="1" max="10" value={volNeeded} onChange={e=>setVolNeeded(e.target.value)} className="w-full text-base text-center border-2 border-slate-300 dark:border-white/20 rounded-xl p-4 outline-none focus:border-[#6366f1] bg-white/60 dark:bg-white/5 text-white transition-colors"/>
        </div>

        <div className="pt-7 relative z-10 w-full md:w-auto h-[88px] flex items-end">
           <motion.button 
             whileHover={{ scale: loading ? 1 : 1.02 }}
             transition={{ type: "spring", stiffness: 300 }}
             whileTap={{ scale: loading ? 1 : 0.95 }}
             onClick={handleMatch} 
             disabled={loading} 
             className="w-full md:w-48 bg-[#6366f1] hover:bg-[#4f46e5] text-white py-4 px-4 rounded-xl font-bold transition-colors shadow-md hover:shadow-lg flex justify-center items-center gap-2 overflow-hidden relative"
           >
             {loading ? (
               <>
                 <Loader2 className="animate-spin w-5 h-5 text-white"/>
                 Analyzing...
                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
               </>
             ) : (
               <>
                 <Sparkles className="w-5 h-5 text-white"/> Run AI Match
               </>
             )}
           </motion.button>
        </div>
      </div>

      {/* Results Section */}
      <AnimatePresence>
      {matches && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="mt-10">
          <h2 className="text-2xl font-serif text-slate-900 dark:text-slate-50 mb-6 flex items-center gap-2 tracking-wide"><Target className="text-[#10B981]"/> Optimal Assignments</h2>
          <motion.div variants={listVariants} initial="hidden" animate="show" className="space-y-4">
             {matches?.length > 0 ? matches?.map((m, i) => (
                <motion.div variants={itemVariants} whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300 }} key={i} className="bg-white/40 dark:bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-300 dark:border-white/20 hover:border-slate-400 dark:hover:border-white/40 transition-shadow flex flex-col sm:flex-row gap-4 items-center justify-between relative overflow-hidden group">
                   <div className="absolute top-0 left-0 h-full bg-[#10B981]/10 transition-all duration-1000 ease-in-out" style={{ width: '0%' }}></div>
                   
                   <div className="flex items-center gap-4 flex-1 relative z-10">
                      <div className="w-16 h-16 rounded-full border-4 border-slate-300 dark:border-white/20 flex items-center justify-center relative overflow-hidden bg-white/60 dark:bg-white/5 backdrop-blur-md">
                         <span className="text-xl font-bold text-slate-900 dark:text-slate-50 relative z-10">{m.score}</span>
                         {/* Circle fill representing score */}
                         <motion.div 
                           initial={{ height: 0 }} 
                           animate={{ height: `${m.score}%` }} 
                           transition={{ duration: 1.5, type: "spring", bounce: 0.4 }} 
                           className="absolute bottom-0 left-0 w-full bg-[#10B981]/40"
                         ></motion.div>
                      </div>
                      <div>
                         <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-1 group-hover:text-[#10B981] transition-colors">{m.name}</h3>
                         <p className="text-sm text-slate-700 dark:text-slate-300">{m.reason}</p>
                      </div>
                   </div>
                   
                   <div className="relative z-10 w-full sm:w-36 h-10">
                     <AnimatePresence mode="wait">
                       {assigned[i] ? (
                         <motion.div key="assigned" initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} exit={{opacity:0}} className="w-full h-full bg-[#10B981] text-white rounded-lg flex items-center justify-center glow-green font-bold text-sm gap-2 shadow-lg">
                            <CheckCircle className="w-4 h-4"/> Assigned
                         </motion.div>
                       ) : (
                         <motion.button key="assignBtn" whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }} whileTap={{ scale: 0.95 }} onClick={() => handleAssign(i)} className="w-full h-full bg-[#6366f1]/20 text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-colors font-bold rounded-lg text-sm flex items-center justify-center">
                            Assign Task
                         </motion.button>
                       )}
                     </AnimatePresence>
                   </div>
                </motion.div>
             )) : (
                <motion.div variants={itemVariants} className="text-center py-10 bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl border border-slate-300 dark:border-white/20 text-slate-500 dark:text-slate-400">No compatible volunteers found for this task currently.</motion.div>
             )}
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.div>
  );
}
