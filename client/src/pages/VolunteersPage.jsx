import { useState, useEffect } from 'react';
import { fetchVolunteers, addVolunteer } from '../api';
import { Search, UserPlus, HeartHandshake, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VolunteersPage() {
  const [volunteers, setVolunteers] = useState([]);
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', area: '', skills: '', hours_per_week: '', languages: '', transport: 'None'
  });

  const loadVolunteers = () => {
    fetchVolunteers().then(res => setVolunteers(res.data)).catch(console.error);
  };

  useEffect(() => { loadVolunteers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addVolunteer(formData);
      setFormData({ name: '', area: '', skills: '', hours_per_week: '', languages: '', transport: 'None' });
      loadVolunteers();
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
      alert('Error adding volunteer');
    } finally {
      setLoading(false);
    }
  };

  const filtered = volunteers.filter(v => {
    const stringData = `${v.name} ${v.area}`.toLowerCase();
    const matchSearch = stringData.includes(search.toLowerCase());
    const matchSkill = skillFilter ? v.skills.some(s => s.toLowerCase().includes(skillFilter.toLowerCase())) : true;
    return matchSearch && matchSkill;
  });

  const allSkills = Array.from(new Set(volunteers.flatMap(v => v.skills)));

  const listVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const cardVariants = { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300 } } };

  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="space-y-8">
       <div>
         <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2">Volunteer Portal</h1>
         <p className="text-slate-500 dark:text-slate-400">Manage, search, and recruit community heroes.</p>
       </div>

       <div className="grid lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-6">
            <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} className="flex gap-4 bg-white/40 dark:bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-sm border border-slate-300 dark:border-white/20 items-center transition-all">
              <Search className="text-slate-500 dark:text-slate-400 ml-2 animate-pulse" />
              <input type="text" placeholder="Search by name or area..." className="flex-1 outline-none text-white placeholder-slate-400 bg-transparent" value={search} onChange={e=>setSearch(e.target.value)} />
              <div className="border-l border-slate-300 dark:border-white/20 pl-4">
                <select className="outline-none text-slate-800 dark:text-slate-200 bg-transparent [&>option]:bg-slate-800" value={skillFilter} onChange={e=>setSkillFilter(e.target.value)}>
                  <option value="">All Skills</option>
                  {allSkills.map((s,i) => <option key={i} value={s}>{s}</option>)}
                </select>
              </div>
            </motion.div>

            <motion.div variants={listVariants} initial="hidden" animate="show" className="grid sm:grid-cols-2 gap-4">
               <AnimatePresence>
                 {filtered?.map(v => (
                   <motion.div variants={cardVariants} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} key={v?.id} layoutId={v?.id} className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-slate-300 dark:border-white/20 hover:shadow-lg transition-shadow relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#10B981]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="flex justify-between items-start mb-4 relative z-10">
                         <div className="flex gap-3 items-center">
                           <div className="relative w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-md">
                             <div className="absolute inset-0 bg-gradient-to-tr from-[#6366f1] via-[#10B981] to-gold animate-[spin_4s_linear_infinite] opacity-30 group-hover:opacity-100 transition-opacity"></div>
                             <div className="w-10 h-10 bg-white/40 dark:bg-white/10 rounded-full flex items-center justify-center font-serif font-bold text-lg text-slate-900 dark:text-slate-50 relative z-10 z-10">
                                {v?.name?.charAt(0)}
                             </div>
                           </div>
                           <div>
                             <p className="font-bold text-slate-900 dark:text-slate-50 transition-colors">{v?.name}</p>
                             <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1"><HeartHandshake className="w-3 h-3 text-[#10B981]"/> {v?.area}</p>
                           </div>
                         </div>
                         <span className={`text-[10px] font-bold px-2 py-1 rounded-full shadow-inner uppercase ${v?.status === 'active' ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-white/40 dark:bg-white/10 text-slate-500 dark:text-slate-400'}`}>
                           {v?.status}
                         </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-4 relative z-10 min-h-[24px]">
                        {v?.skills?.map((s,i) => 
                          <motion.span initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay: i*0.1 + 0.3, type: "spring" }} key={i} className="text-xs bg-[#6366f1]/80 text-white shadow font-semibold px-2 py-1 rounded-md">{s}</motion.span>
                        )}
                      </div>
                      <div className="text-xs text-slate-700 dark:text-slate-300 grid flex-1 grid-cols-2 gap-y-2 relative z-10 bg-white/60 dark:bg-white/5 p-2 rounded-lg border border-dashed border-slate-200 dark:border-white/10">
                        <div><span className="font-semibold text-slate-500 dark:text-slate-400">Hours:</span> <span className="text-[#10B981] font-bold">{v?.hours_per_week}/wk</span></div>
                        <div><span className="font-semibold text-slate-500 dark:text-slate-400">Transport:</span> {v?.transport}</div>
                        <div className="col-span-2"><span className="font-semibold text-slate-500 dark:text-slate-400">Lang:</span> {v?.languages?.join(', ')}</div>
                      </div>
                   </motion.div>
                 ))}
               </AnimatePresence>
               {filtered?.length === 0 && <p className="col-span-2 text-center py-10 text-gray-500 italic">No volunteers match your criteria.</p>}
            </motion.div>
         </div>

         {/* Add Volunteer Form */}
         <div className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg transition-all border border-slate-300 dark:border-white/20 h-fit sticky top-24">
            <h2 className="text-2xl font-serif mb-6 text-[#10B981] flex items-center gap-2">
              <UserPlus className="w-5 h-5"/> Add Volunteer
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input required type="text" id="vname" className="peer w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-sm text-white" 
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Full Name" />
                <label htmlFor="vname" className="absolute left-3 top-1 text-[10px] text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-3.5 peer-placeholder-shown:font-normal peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Full Name</label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                 <div className="relative">
                    <input required type="text" id="varea" className="peer w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-sm text-white" 
                      value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} placeholder="Area" />
                    <label htmlFor="varea" className="absolute left-3 top-1 text-[10px] text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Base Area</label>
                 </div>
                 <div className="relative">
                    <input required type="number" min="1" id="vh" className="peer w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-sm text-white" 
                      value={formData.hours_per_week} onChange={e => setFormData({...formData, hours_per_week: e.target.value})} placeholder="Hrs" />
                    <label htmlFor="vh" className="absolute left-3 top-1 text-[10px] text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Hours/Week</label>
                 </div>
              </div>
              <div className="relative">
                <input required type="text" id="vsk" className="peer w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-sm text-white" 
                  value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="Skills"/>
                <label htmlFor="vsk" className="absolute left-3 top-1 text-[10px] text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Skills (comma sep)</label>
              </div>
              <div className="relative">
                <input required type="text" id="vlg" className="peer w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-sm text-white" 
                  value={formData.languages} onChange={e => setFormData({...formData, languages: e.target.value})} placeholder="Languages"/>
                 <label htmlFor="vlg" className="absolute left-3 top-1 text-[10px] text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Languages</label>
              </div>
              <div className="relative">
                <select className="w-full rounded border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-3 outline-none focus:border-[#6366f1] text-sm text-white [&>option]:bg-slate-800" 
                  value={formData.transport} onChange={e=>setFormData({...formData, transport: e.target.value})}>
                  <option>None</option>
                  <option>Car</option>
                  <option>Truck</option>
                  <option>Public</option>
                </select>
                <label className="absolute left-3 top-1 text-[9px] text-slate-500 dark:text-slate-400 pointer-events-none">Transport</label>
              </div>
              
              <div className="h-12 w-full mt-4 relative">
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.div key="check" initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} exit={{opacity:0}} className="absolute inset-0 bg-[#10B981] text-white rounded-lg flex items-center justify-center font-bold gap-2 shadow-lg glow-green">
                      <Check className="w-5 h-5"/> Added!
                    </motion.div>
                  ) : (
                    <motion.button key="btn" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} whileTap={{ scale: 0.95 }} disabled={loading} type="submit" 
                      className="absolute inset-0 w-full bg-[#6366f1] text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-colors flex items-center justify-center gap-2 overflow-hidden">
                      {loading ? (
                         <>
                           <Loader2 className="animate-spin w-4 h-4"/> Registering
                           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_1s_infinite]"></div>
                         </>
                      ) : 'Register Profile'}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </form>
         </div>
       </div>
    </motion.div>
  );
}
