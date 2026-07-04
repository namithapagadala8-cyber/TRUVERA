import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Users, Briefcase, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Onboarding() {
  const navigate = useNavigate();
  const { setUserRole } = useApp();
  const [step, setStep] = useState('transition'); // transition, questions, selection
  const [expectations, setExpectations] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setStep('questions'), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleRoleSelection = (role) => {
    setUserRole(role);
    if (role === 'company') navigate('/company');
    else if (role === 'non-coding') navigate('/non-coding-dashboard');
    else navigate('/student-career-path');
  };

  return (
    <div className="min-h-screen bg-navy-900 text-white flex items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {step === 'transition' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-trustblue-500 mb-4">Your career evolution starts here...</h2>
            <p className="text-xl text-slate-400 tracking-widest uppercase">Initializing Truvera Protocol</p>
          </motion.div>
        )}

        {step === 'questions' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl bg-navy-800 p-8 rounded-3xl border border-navy-700"
          >
            <h2 className="text-2xl font-bold mb-6">What are your career goals?</h2>
            <textarea 
              className="w-full bg-navy-900 border border-navy-700 rounded-xl p-4 text-white h-40 focus:ring-2 focus:ring-trustblue-500 outline-none mb-6"
              placeholder="Tell us what you expect to achieve with Truvera..."
              value={expectations}
              onChange={(e) => setExpectations(e.target.value)}
            />
            <button 
              onClick={() => setStep('selection')}
              disabled={!expectations.trim()}
              className="w-full bg-trustblue-600 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>Continue</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 'selection' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center max-w-5xl w-full"
          >
            <h2 className="text-3xl font-bold mb-12">Who are you?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <button 
                onClick={() => handleRoleSelection('student')}
                className="bg-navy-800 p-8 rounded-3xl border border-navy-700 hover:border-trustblue-500 hover:scale-105 transition-all group"
              >
                <Code className="w-16 h-16 text-trustblue-500 mb-6 mx-auto group-hover:animate-bounce" />
                <h3 className="text-2xl font-bold mb-2">Student Expert</h3>
                <p className="text-slate-400">Master coding paths and build a verified portfolio.</p>
              </button>

              <button 
                onClick={() => handleRoleSelection('non-coding')}
                className="bg-navy-800 p-8 rounded-3xl border border-navy-700 hover:border-trustblue-500 hover:scale-105 transition-all group"
              >
                <Users className="w-16 h-16 text-trustblue-500 mb-6 mx-auto group-hover:animate-bounce" />
                <h3 className="text-2xl font-bold mb-2">Non-Coding Professional</h3>
                <p className="text-slate-400">Focus on Product, Design, and management career tracks.</p>
              </button>

              <button 
                onClick={() => handleRoleSelection('company')}
                className="bg-navy-800 p-8 rounded-3xl border border-navy-700 hover:border-trustblue-500 hover:scale-105 transition-all group"
              >
                <Briefcase className="w-16 h-16 text-trustblue-500 mb-6 mx-auto group-hover:animate-bounce" />
                <h3 className="text-2xl font-bold mb-2">Hiring Partner</h3>
                <p className="text-slate-400">Find vetted talent based on proven deliverables.</p>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
