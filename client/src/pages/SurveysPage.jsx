import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '../api';
import { FileUp, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SurveysPage() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(null);
  const [customFileState, setCustomFileState] = useState(null);
  const [formData, setFormData] = useState({
    org: '',
    area: '',
    people_affected: '',
    description: ''
  });

  const loadSurveys = () => {
    api.get('/surveys').then(res => setSurveys(res.data)).catch(console.error);
  };

  useEffect(() => { loadSurveys(); }, []);

  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) setCustomFileState(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'image/*': [] }, maxFiles: 1
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitSuccess(null);

    const data = new FormData();
    data.append('org', formData.org);
    data.append('area', formData.area);
    data.append('people_affected', formData.people_affected);
    data.append('description', formData.description);
    if (customFileState) data.append('image', customFileState);

    try {
      const res = await api.post('/surveys', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setFormData({ org: '', area: '', people_affected: '', description: '' });
      setCustomFileState(null);
      setSubmitSuccess(res.data.summary);
      loadSurveys();
      // Hide success morph after 3 sec
      setTimeout(() => setSubmitSuccess(null), 3000);
    } catch (err) {
      console.error(err);
      alert('Error submitting survey');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-serif text-slate-900 dark:text-slate-50 mb-2 tracking-wide">Survey Ingestion</h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">Upload physical field reports or enter details manually. Our AI will extract data, prioritise, and categorise needs instantly.</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 mt-6">
        {/* Form Section */}
        <motion.div variants={itemVariants} className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-slate-300 dark:border-white/20 relative group">
          <h2 className="text-2xl font-serif mb-6 text-[#10B981] flex items-center gap-2">
            <FileUp className="w-5 h-5"/> Document Digitizer
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div 
              {...getRootProps()} 
              className={`marching-ants-border p-8 text-center cursor-pointer transition-all duration-300 ${
                isDragActive ? 'bg-[#10B981]/10 glow-green scale-105' : 'hover:bg-white/60 dark:bg-white/5 hover:border-slate-400 dark:hover:border-white/40'
              }`}
            >
              <input {...getInputProps()} />
              {customFileState ? (
                <motion.div initial={{scale:0}} animate={{scale:1}} className="text-[#10B981] font-bold">Selected: {customFileState.name}</motion.div>
              ) : (
                <div className="text-slate-500 dark:text-slate-400">
                  <p className="font-medium text-slate-800 dark:text-slate-200">Drag & drop a survey photo here</p>
                  <p className="text-sm">Or click to browse (Gemini Vision extraction)</p>
                </div>
              )}
            </div>

            <div className="flex justify-center -mt-2 mb-2">
              <span className="text-xs font-semibold bg-[#6366f1]/10 text-[#6366f1] px-3 py-1.5 rounded-full border border-[#6366f1]/30 shadow-[0_0_10px_rgba(99,102,241,0.1)] flex items-center gap-1.5">
                ✨ AI Multilingual Engine Active: Auto-translating Marathi/Hindi/English.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-5 pt-2">
              <div className="relative">
                <input required type="text" id="org" className="peer w-full rounded-b-lg border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-4 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-white" 
                  value={formData.org} onChange={e => setFormData({...formData, org: e.target.value})} placeholder="NGO Source" />
                <label htmlFor="org" className="absolute left-3 top-2 text-xs text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">NGO Source</label>
              </div>
              <div className="relative">
                <input required type="text" id="area" className="peer w-full rounded-b-lg border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-4 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-white" 
                  value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} placeholder="Area / Ward" />
                <label htmlFor="area" className="absolute left-3 top-2 text-xs text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Area / Ward</label>
              </div>
            </div>
            
            <div className="relative">
              <input required type="number" id="people" className="peer w-full rounded-b-lg border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-4 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-white" 
                value={formData.people_affected} onChange={e => setFormData({...formData, people_affected: e.target.value})} placeholder="People Affected" />
               <label htmlFor="people" className="absolute left-3 top-2 text-xs text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">People Affected (Est.)</label>
            </div>

            <div className="relative">
              <textarea required rows="3" id="desc" className="peer w-full rounded-b-lg border-b-2 border-slate-300 dark:border-white/20 bg-white/60 dark:bg-white/5 px-3 py-4 outline-none focus:border-[#6366f1] transition-colors placeholder-transparent text-white" 
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Additional Context" />
              <label htmlFor="desc" className="absolute left-3 top-2 text-xs text-[#6366f1] font-bold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-500 dark:text-slate-400 peer-placeholder-shown:top-4 peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#6366f1] peer-focus:font-bold pointer-events-none">Additional Context (Manual notes)</label>
            </div>

            <div className="relative h-14 w-full">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div key="success" initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} exit={{opacity:0}} className="absolute inset-0 bg-[#10B981] text-white rounded-lg flex items-center justify-center font-bold gap-2 shadow-lg">
                    <CheckCircle /> Processed by AI
                  </motion.div>
                ) : (
                  <motion.button key="submit" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} whileTap={{ scale: 0.95 }} disabled={loading} type="submit" 
                    className="absolute inset-0 w-full bg-[#6366f1] hover:bg-[#4f46e5] text-white rounded-lg font-bold transition-colors shadow-md disabled:opacity-80 flex items-center justify-center gap-2 overflow-hidden relative">
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5"/> Analyzing Payload
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]"></div>
                      </>
                    ) : 'Process Survey'}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>

        {/* Existing Reports List */}
        <motion.div variants={itemVariants} className="bg-white/40 dark:bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-slate-300 dark:border-white/20 flex flex-col h-[600px]">
          <h2 className="text-2xl font-serif mb-6 text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Clock className="w-5 h-5 text-slate-500 dark:text-slate-400"/> Recent Extractions
          </h2>
          <motion.div className="flex-1 overflow-y-auto space-y-4 pr-2"
              variants={containerVariants} initial="hidden" animate="show"
          >
            {surveys?.map((s) => (
              <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }} variants={itemVariants} key={s?.id} className="p-4 border border-slate-200 dark:border-white/10 rounded-xl hover:border-slate-300 dark:border-white/30 transition-colors bg-white/60 dark:bg-white/5 hover:bg-white/40 dark:bg-white/10 relative overflow-hidden group cursor-default">
                <div className="absolute left-0 top-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity bg-[#6366f1] duration-300"></div>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-white transition-colors">{s.org} &bull; {s.area}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded shadow-sm ${s.urgency === 'critical' ? 'bg-accent text-white animate-pulse shadow-rose-500/50' : s.urgency === 'high' ? 'bg-gold text-white' : 'bg-[#10B981]/20 text-[#10B981]'}`}>
                    {s.urgency.toUpperCase()}
                  </span>
                </div>
                <div className="flex gap-2 mb-2">
                  <span className="text-xs bg-white/40 dark:bg-white/10 text-slate-700 dark:text-slate-300 px-2 py-1 rounded shadow-inner">{s.category}</span>
                  <span className="text-xs bg-[#6366f1] text-white px-2 py-1 rounded shadow-md">Score: {s.priority_score}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 italic">"{s.summary}"</p>
              </motion.div>
            ))}
            {surveys?.length === 0 && <p className="text-slate-500 dark:text-slate-400 italic text-sm">No surveys found.</p>}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
