import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserSimulations, deleteSimulation, updateSimulation } from '../services/dbService';
import { useCareer } from '../context/CareerContext';
import { Trash2, ExternalLink, Plus, BookOpen, Clock, Activity, Compass } from 'lucide-react'; import { motion } from 'framer-motion';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { setCurrentSimulation } = useCareer();
  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSimulations = useCallback(async () => {
    try {
      const data = await getUserSimulations(currentUser.uid);
      setSimulations(data);
      setError(null);
    } catch (err) {
      console.error("Failed to load history", err);
      setError(err.message || "Failed to load simulations. Please check your database connection.");
    } finally {
      setLoading(false);
    }
  }, [currentUser.uid]);

  useEffect(() => {
    fetchSimulations();
  }, [fetchSimulations]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this simulation?")) {
      try {
        await deleteSimulation(id);
        setSimulations(simulations.filter(sim => sim.id !== id));
      } catch (error) {
        console.error("Failed to delete", error);
      }
    }
  };

  const handleViewSimulation = (sim) => {
    setCurrentSimulation(sim);
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await updateSimulation(id, { status: newStatus });
      setSimulations(simulations.map(sim => sim.id === id ? { ...sim, status: newStatus } : sim));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Welcome back, {currentUser.displayName?.split(' ')[0] || 'Explorer'}!</h1>
          <p className="text-slate-600 mt-2">Here is your career exploration history.</p>
        </div>
        <Link to="/select-career" className="btn-primary flex items-center gap-2">
          <Plus size={20} /> New Simulation
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="glass-card p-6 flex items-center gap-4 border-indigo-100">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl"><BookOpen size={28} /></div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Saved Paths</p>
            <p className="text-3xl font-bold text-slate-800">{simulations.length}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Your Simulations</h2>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-2xl text-center">
          <h3 className="font-bold text-lg mb-2">Error Connecting to Database</h3>
          <p>{error}</p>
          <p className="mt-4 text-sm font-medium">Please ensure you have created a Firestore Database in your Firebase Console.</p>
        </div>
      ) : simulations.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <div className="inline-block p-4 bg-slate-100 text-slate-400 rounded-full mb-4">
            <Compass size={48} />
          </div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">No paths explored yet</h3>
          <p className="text-slate-500 mb-6">Start your first career simulation to see what the future holds.</p>
          <Link to="/select-career" className="btn-primary">Start Exploring</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {simulations.map((sim, index) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={sim.id}
              className="glass-card p-6 flex flex-col h-full hover:-translate-y-1 transition-transform relative group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-800">{sim.careerName}</h3>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${sim.difficultyLevel?.toLowerCase().includes('hard') || sim.difficultyLevel?.toLowerCase().includes('competitive')
                    ? 'bg-red-100 text-red-700'
                    : sim.difficultyLevel?.toLowerCase().includes('moderate')
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                  {sim.difficultyLevel}
                </span>
              </div>
              <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">{sim.summary}</p>

              <div className="flex items-center text-xs text-slate-400 mb-4 justify-between">
                <div className="flex items-center">
                  <Clock size={14} className="mr-1" />
                  {new Date(sim.createdAt).toLocaleDateString()}
                </div>
                <select 
                  value={sim.status || 'Considering'} 
                  onChange={(e) => handleUpdateStatus(sim.id, e.target.value)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-xs px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="Considering">Considering</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Abandoned">Abandoned</option>
                  <option value="Decided">Decided</option>
                </select>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <Link
                  to="/simulation"
                  onClick={() => handleViewSimulation(sim)}
                  className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 text-sm"
                >
                  <ExternalLink size={16} /> View Details
                </Link>
                <button
                  onClick={() => handleDelete(sim.id)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-2 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100"
                  title="Delete Simulation"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
