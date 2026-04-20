import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCareer } from '../context/CareerContext';
import { useAuth } from '../context/AuthContext';
import { saveSimulation } from '../services/dbService';
import { Bookmark, BookmarkCheck, Calendar, Clock, AlertTriangle, ArrowRight, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const SimulationResult = () => {
  const { currentSimulation } = useCareer();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // If no simulation is loaded, redirect to selection
  if (!currentSimulation) {
    return <Navigate to="/select-career" />;
  }

  // Parse the structured data (assumes currentSimulation matches our Gemini JSON format)
  const { 
    careerName, 
    summary, 
    difficultyLevel, 
    timeline = [], 
    dailyRoutine = {}, 
    challenges = [], 
    whatIfIFail = [] 
  } = currentSimulation;

  const handleSave = async () => {
    if (saved) return;
    setSaving(true);
    try {
      await saveSimulation(currentUser.uid, currentSimulation);
      setSaved(true);
    } catch (error) {
      console.error("Failed to save", error);
      alert("Failed to save simulation.");
    } finally {
      setSaving(false);
    }
  };

  const getDifficultyColor = (diff = '') => {
    const d = diff.toLowerCase();
    if (d.includes('hard') || d.includes('competitive')) return 'text-red-600 bg-red-100 border-red-200';
    if (d.includes('moderate')) return 'text-amber-600 bg-amber-100 border-amber-200';
    return 'text-emerald-600 bg-emerald-100 border-emerald-200';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-bold text-white">{careerName}</h1>
              <span className={`px-3 py-1 text-sm font-bold rounded-full border ${getDifficultyColor(difficultyLevel)}`}>
                {difficultyLevel}
              </span>
            </div>
            <p className="text-slate-300 text-lg max-w-3xl">{summary}</p>
          </div>
          <button 
            onClick={handleSave}
            disabled={saving || saved}
            className={`btn-primary flex items-center gap-2 whitespace-nowrap ${saved ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}
          >
            {saving ? (
              <span className="animate-pulse">Saving...</span>
            ) : saved ? (
              <><BookmarkCheck size={20} /> Saved to Path</>
            ) : (
              <><Bookmark size={20} /> Save Path</>
            )}
          </button>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column: Timeline */}
        <div className="md:col-span-2 space-y-8">
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8"
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Calendar className="text-indigo-500" /> Career Timeline
            </h2>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  {/* Icon */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-100 text-indigo-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    {index + 1}
                  </div>
                  {/* Card */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-white/50 shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-indigo-600 text-sm">{item.year}</span>
                      <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-lg">{item.phase}</span>
                    </div>
                    <p className="text-slate-700 text-sm mb-3">{item.description}</p>
                    {item.keyExams && item.keyExams.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {item.keyExams.map((exam, i) => (
                          <span key={i} className="text-xs font-medium px-2 py-1 bg-rose-50 text-rose-600 rounded border border-rose-100">
                            Exam: {exam}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Backup Plans */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 bg-amber-50/50 border-amber-100"
          >
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ShieldAlert className="text-amber-500" /> "What If I Fail?" 
            </h2>
            <p className="text-slate-600 mb-6">Reality check: Not everyone makes it. Here are realistic alternative paths based on the skills you've gained.</p>
            
            <div className="space-y-4">
              {whatIfIFail.map((alt, index) => (
                <div key={index} className="flex gap-4 p-4 bg-white/60 rounded-xl border border-amber-200/60 shadow-sm">
                  <ArrowRight className="text-amber-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-800">{alt.alternativeCareer}</h4>
                    <p className="text-sm text-slate-600 mt-1">{alt.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Right Column: Routine & Challenges */}
        <div className="space-y-8">
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Clock className="text-emerald-500" /> Day in the Life
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Morning</h4>
                <p className="text-slate-700 text-sm">{dailyRoutine.morning}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Afternoon</h4>
                <p className="text-slate-700 text-sm">{dailyRoutine.afternoon}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Evening</h4>
                <p className="text-slate-700 text-sm">{dailyRoutine.evening}</p>
              </div>
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 border-red-100"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <AlertTriangle className="text-red-500" /> Brutal Reality
            </h2>
            <ul className="space-y-3">
              {challenges.map((challenge, index) => (
                <li key={index} className="flex gap-3 text-sm text-slate-700">
                  <span className="text-red-400 font-bold">•</span> {challenge}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default SimulationResult;
