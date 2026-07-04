import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Briefcase, ArrowRight, Star, Target, Zap } from 'lucide-react';
import TruveraLogo from '../components/TruveraLogo';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section text-gray-900">
      {/* Header with Logo */}
      <header className="py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TruveraLogo size={120} showTagline />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-blue-900 mb-6"
          >
            Welcome to Truvera
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
          >
            Your trusted platform for career development and talent acquisition. 
            Bridge the gap between learning and real-world opportunities.
          </motion.p>
          
          {/* Benefits */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto"
          >
            <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
              <Star className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Expert Guidance</h3>
              <p className="text-sm text-gray-600">Learn from industry experts and real-world projects</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
              <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Career Focused</h3>
              <p className="text-sm text-gray-600">Tailored learning paths for your career goals</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
              <Zap className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Fast Track</h3>
              <p className="text-sm text-gray-600">Quick path from learning to employment</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three Categories */}
      <section className="py-16 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-bold text-center text-blue-900 mb-12"
          >
            Choose Your Path
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Student Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-2xl text-white cursor-pointer shadow-xl"
              onClick={() => navigate('/query')}
            >
              <GraduationCap className="w-16 h-16 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Student</h3>
              <p className="text-blue-100 mb-6">
                Start your learning journey with comprehensive coding paths, 
                real-world projects, and AI-powered resume building.
              </p>
              <div className="flex items-center text-blue-200 hover:text-white transition-colors">
                <span className="font-medium">Get Started</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </motion.div>

            {/* Company Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl text-white cursor-pointer shadow-xl"
              onClick={() => navigate('/query')}
            >
              <Users className="w-16 h-16 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Company</h3>
              <p className="text-gray-300 mb-6">
                Find pre-vetted talent, review candidate portfolios, 
                and make data-driven hiring decisions.
              </p>
              <div className="flex items-center text-gray-400 hover:text-white transition-colors">
                <span className="font-medium">Find Talent</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </motion.div>

            {/* Non-Coding Career Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-teal-600 to-teal-700 p-8 rounded-2xl text-white cursor-pointer shadow-xl"
              onClick={() => navigate('/query')}
            >
              <Briefcase className="w-16 h-16 mb-4" />
              <h3 className="text-2xl font-bold mb-3">Non-Coding Career</h3>
              <p className="text-teal-100 mb-6">
                Explore software-side roles, project management, 
                and tech careers that don't require coding.
              </p>
              <div className="flex items-center text-teal-200 hover:text-white transition-colors">
                <span className="font-medium">Explore Options</span>
                <ArrowRight className="w-5 h-5 ml-2" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-gray-600">
        <p>&copy; 2024 Truvera. All rights reserved.</p>
        <p className="text-sm mt-2">Empowering careers, building futures.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
