import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Briefcase, Users, Star, ArrowRight } from 'lucide-react';
import TruveraLogo from '../components/TruveraLogo';
import { useApp } from '../context/AppContext';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { setUserRole, setUserName } = useApp();
  const [step, setStep] = useState(1);
  const [expectations, setExpectations] = useState('');
  const [name, setName] = useState('');

  const roles = [
    {
      id: 'student',
      title: 'Coding Student',
      description: 'Learn programming from scratch or solve real-world problems',
      icon: Code,
      color: 'from-blue-500 to-blue-700'
    },
    {
      id: 'company',
      title: 'Hiring Company',
      description: 'Find verified talent based on actual performance',
      icon: Briefcase,
      color: 'from-green-500 to-green-700'
    },
    {
      id: 'non-coding',
      title: 'Non-Coding Career',
      description: 'Explore tech careers without extensive coding',
      icon: Users,
      color: 'from-purple-500 to-purple-700'
    }
  ];

  const handleRoleSelect = (role) => {
    setUserRole(role);
    setStep(2);
  };

  const handleSubmit = () => {
    setUserName(name);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8"
          >
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-md">
                  <TruveraLogo size={180} showTagline={false} />
                </div>
              </div>
              <h1 className="text-5xl font-bold text-gray-900">
                Welcome to <span className="text-blue-600">Truvera</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Your journey to verified skills and meaningful careers starts here. 
                Choose your path and let's build your future together.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <motion.button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id)}
                    className={`p-8 rounded-2xl border-2 border-gray-200 hover:border-blue-400 
                      transition-all hover:scale-105 bg-white shadow-lg hover:shadow-xl
                      bg-gradient-to-br ${role.color} text-white`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
                    <p className="text-sm opacity-90">{role.description}</p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-2xl p-8 space-y-6"
          >
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Star className="w-16 h-16 text-yellow-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                You're Awesome! 🎉
              </h2>
              <p className="text-lg text-gray-600">
                Before we continue, tell us what you hope to achieve with Truvera
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="text-gray-700 font-medium">Your Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm 
                    focus:border-blue-500 focus:ring-blue-500 p-3 border"
                  placeholder="Enter your name"
                />
              </label>

              <label className="block">
                <span className="text-gray-700 font-medium">
                  What are your expectations from Truvera?
                </span>
                <textarea
                  value={expectations}
                  onChange={(e) => setExpectations(e.target.value)}
                  className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm 
                    focus:border-blue-500 focus:ring-blue-500 p-3 border"
                  rows={4}
                  placeholder="Share your goals, what you want to learn, or who you want to hire..."
                />
              </label>
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleSubmit}
                disabled={!name.trim()}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 
                  disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-full 
                  transition-all hover:scale-105 disabled:scale-100"
              >
                Continue to Login
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
