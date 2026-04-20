import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, Zap, Target, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
  const { currentUser } = useAuth();

  const features = [
    { icon: <Compass className="text-indigo-500" size={32} />, title: 'Realistic Timelines', desc: 'See exactly how many years it takes from high school to your first job.' },
    { icon: <Zap className="text-amber-500" size={32} />, title: 'AI-Powered Scenarios', desc: 'Experience a day in the life generated dynamically based on real data.' },
    { icon: <Target className="text-emerald-500" size={32} />, title: 'Fail-safes & Pivots', desc: 'Explore "What if I fail?" alternatives so you are never stuck.' },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-6xl mx-auto px-4 py-20 lg:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-sm border border-indigo-200"
        >
          Your AI Career Counselor
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6"
        >
          Discover your true path <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500">
            before you commit.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-slate-600 max-w-2xl mb-10"
        >
          Simulate years of education, exams, and daily routines to find out if your dream career is really for you.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to={currentUser ? "/dashboard" : "/signup"} className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
            Start Your Journey <Compass size={20} />
          </Link>
          <a href="#features" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center gap-2">
            How it works
          </a>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full bg-white/50 border-y border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Stop guessing. Start simulating.</h2>
            <p className="text-lg text-slate-600">Making life-changing decisions shouldn't feel like a coin toss.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-8 hover:-translate-y-1 transition-transform"
              >
                <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
