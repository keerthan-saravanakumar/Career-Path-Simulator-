import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateCareerSimulation } from '../services/geminiService';
import { useCareer } from '../context/CareerContext';
import { Sparkles, BrainCircuit, Target } from 'lucide-react';
import { motion } from 'framer-motion';

const PREDEFINED_CAREERS = [
  { id: 'doctor', name: 'Doctor (MBBS/MD)', icon: '🩺' },
  { id: 'engineer', name: 'Software Engineer', icon: '💻' },
  { id: 'upsc', name: 'Civil Services (UPSC)', icon: '🏛️' },
  { id: 'designer', name: 'UI/UX Designer', icon: '🎨' },
  { id: 'lawyer', name: 'Corporate Lawyer', icon: '⚖️' },
  { id: 'ca', name: 'Chartered Accountant', icon: '📊' }
];

const CareerSelection = () => {
  const [selectedCareer, setSelectedCareer] = useState('');
  const [customCareer, setCustomCareer] = useState('');
  const [interests, setInterests] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const customInputRef = useRef(null);

  useEffect(() => {
    if (selectedCareer === 'other' && customInputRef.current) {
      customInputRef.current.focus();
    }
  }, [selectedCareer]);
  
  const navigate = useNavigate();
  const { setCurrentSimulation } = useCareer();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const targetCareer = selectedCareer === 'other' ? customCareer : PREDEFINED_CAREERS.find(c => c.id === selectedCareer)?.name;
    
    if (!targetCareer) {
      setError('Please select or enter a career.');
      return;
    }

    setLoading(true);
    try {
      const simulationData = await generateCareerSimulation(targetCareer, interests);
      setCurrentSimulation(simulationData);
      navigate('/simulation');
    } catch (err) {
      console.error(err);
      setError('Failed to generate simulation. Check your API key and connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Design Your Future</h1>
        <p className="text-lg text-slate-600">Select a path and let AI simulate the journey based on your unique profile.</p>
      </div>

      <div className="glass-card p-8">
        {error && <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 text-sm border border-red-200">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Career Selection */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
              <Target className="text-indigo-500" size={24} /> 
              1. Choose a Career Path
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
              {PREDEFINED_CAREERS.map((career) => (
                <button
                  type="button"
                  key={career.id}
                  onClick={() => setSelectedCareer(career.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selectedCareer === career.id 
                      ? 'border-indigo-500 bg-indigo-50 shadow-md' 
                      : 'border-slate-200 bg-white/50 hover:border-indigo-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{career.icon}</div>
                  <div className="font-semibold text-slate-800">{career.name}</div>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedCareer('other')}
                className={`p-4 rounded-xl border-2 text-left transition-all flex flex-col justify-center items-center ${
                  selectedCareer === 'other' 
                    ? 'border-indigo-500 bg-indigo-50 shadow-md' 
                    : 'border-slate-200 bg-white/50 hover:border-indigo-300'
                }`}
              >
                <div className="text-xl font-medium text-slate-600">Custom Path...</div>
              </button>
            </div>

            {selectedCareer === 'other' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <input
                  ref={customInputRef}
                  type="text"
                  placeholder="e.g., Marine Biologist, Esports Player, Astronaut"
                  className="input-field mt-2 border-indigo-200 focus:border-indigo-500 focus:ring-indigo-500"
                  value={customCareer}
                  onChange={(e) => setCustomCareer(e.target.value)}
                  required
                />
              </motion.div>
            )}
          </div>

          <hr className="border-slate-200" />

          {/* Interests & Strengths */}
          <div>
            <label className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-2">
              <BrainCircuit className="text-emerald-500" size={24} /> 
              2. Your Profile (Optional)
            </label>
            <p className="text-sm text-slate-500 mb-4">Tell us your strengths, weaknesses, or specific interests. The AI will tailor the simulation to you.</p>
            <textarea
              className="input-field min-h-[120px] resize-y"
              placeholder="e.g., I'm good at math but hate public speaking. I want to work remotely."
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end">
            <button 
              type="submit" 
              disabled={loading || (!selectedCareer) || (selectedCareer === 'other' && !customCareer)}
              className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2 w-full md:w-auto"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                  Simulating Future...
                </>
              ) : (
                <>
                  <Sparkles size={20} /> Generate Simulation
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CareerSelection;
