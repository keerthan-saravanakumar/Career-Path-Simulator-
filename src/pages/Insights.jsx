import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserSimulations } from '../services/dbService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Activity } from 'lucide-react';

const Insights = () => {
  const { currentUser } = useAuth();
  const [simulations, setSimulations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimulations = async () => {
      try {
        const data = await getUserSimulations(currentUser.uid);
        setSimulations(data);
      } catch (error) {
        console.error("Failed to load history", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSimulations();
  }, [currentUser.uid]);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600"></div>
    </div>
  );

  if (simulations.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-block p-6 bg-indigo-50 text-indigo-400 rounded-full mb-6">
          <Activity size={64} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">No Data to Analyze Yet</h2>
        <p className="text-slate-600 mt-4 mb-8 max-w-md mx-auto text-lg">
          Generate and save some career paths to unlock your personalized insights dashboard.
        </p>
        <Link 
          to="/select-career" 
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-xl transition-all shadow-lg shadow-indigo-200"
        >
          Explore Careers
        </Link>
      </div>
    );
  }

  // Prepare data for charts using useMemo (optimization requirement)
  const examData = React.useMemo(() => {
    return simulations.map(sim => {
      let examCount = 0;
      if (sim.timeline) {
        sim.timeline.forEach(phase => {
          if (phase.keyExams) {
            examCount += phase.keyExams.length;
          }
        });
      }
      return {
        name: sim.careerName,
        exams: examCount,
        difficulty: sim.difficultyLevel
      };
    });
  }, [simulations]);

  const pieData = React.useMemo(() => {
    const difficultyCounts = simulations.reduce((acc, sim) => {
      const diff = sim.difficultyLevel || 'Unknown';
      acc[diff] = (acc[diff] || 0) + 1;
      return acc;
    }, {});

    return Object.keys(difficultyCounts).map(key => ({
      name: key,
      value: difficultyCounts[key]
    }));
  }, [simulations]);

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#ef4444'];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Activity className="text-indigo-600" size={32}/> 
          Your Career Insights
        </h1>
        <p className="text-slate-600 mt-2">Analytical breakdown of the paths you are exploring.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass-card p-6 h-96 flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Exams Required per Career</h3>
          <div className="flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={examData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="exams" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 h-96 flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Difficulty Distribution</h3>
          <div className="flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
