import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Target, Code, ArrowRight, AlertCircle, TrendingUp, Clock, FileText, Award, Star, User, Zap, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const StudentCareerPath = () => {
  const navigate = useNavigate();
  const { progress, completedTasks, userName, setIsLoggedIn, setUserRole, setUserName, setUserEmail } = useApp();
  const [selectedTopic, setSelectedTopic] = useState('Web Development');
  const [todayFocus, setTodayFocus] = useState('JavaScript Fundamentals');
  const [recommendations, setRecommendations] = useState([
    'Complete React Hooks tutorial',
    'Build a small project',
    'Review CSS Grid concepts'
  ]);
  const recommendationPool = [
    'Practice 20 JavaScript problems',
    'Refactor a past project',
    'Watch an API design workshop',
    'Write tests for one module',
    'Update your GitHub README'
  ];

  const topics = ['Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing'];
  const stats = {
    completed: completedTasks.length,
    pending: 8,
    streaks: 15,
    lastActive: '2 hours ago',
    nextUp: 'React Hooks Sprint'
  };

  const handlePathSelection = (path) => {
    if (path === 'scratch') {
      navigate('/code-from-scratch');
    } else {
      navigate('/missions-and-tasks');
    }
  };

  const handleAddRecommendation = () => {
    const next = recommendationPool[recommendations.length % recommendationPool.length];
    setRecommendations([...recommendations, next]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserName('');
    setUserEmail('');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-blue-900">Truvera</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/code-from-scratch')}
                className="text-gray-600 hover:text-gray-900"
                title="Learning Resources"
              >
                <BookOpen className="w-5 h-5" />
              </button>
              <button 
                onClick={() => navigate('/missions-and-tasks')}
                className="text-gray-600 hover:text-gray-900"
                title="View Tasks"
              >
                <Target className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {userName || 'Student'}
                  </p>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-blue-600 hover:text-blue-700"
                  >
                    Logout
                  </button>
                </div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {(userName || 'S').charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <p className="text-sm text-gray-500">Welcome back</p>
            <h2 className="text-2xl font-bold text-gray-900">
              {userName ? `Hi, ${userName}!` : 'Hi, Student!'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Continue your path and keep your streak alive.
            </p>
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Profile
          </button>
        </motion.div>
        {/* Top Section: Workspace and Progress */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Selected Topic Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Your Workspace</h2>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {topics.map(topic => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{selectedTopic}</h3>
                <Code className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-gray-600 mb-4">
                Master {selectedTopic.toLowerCase()} through hands-on projects and real-world applications.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-3">
                  <p className="text-sm text-gray-600">Current Level</p>
                  <p className="font-bold text-blue-600">Intermediate</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <p className="text-sm text-gray-600">Est. Time</p>
                  <p className="font-bold text-blue-600">6 weeks</p>
                </div>
              </div>
            </div>

            {/* Today's Focus */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-gray-900">Today's Focus</h3>
              </div>
              <p className="text-gray-800 font-medium">{todayFocus}</p>
              <div className="mt-2 flex items-center space-x-2">
                <div className="flex-1 bg-yellow-200 rounded-full h-2">
                  <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <span className="text-sm text-gray-600">60%</span>
              </div>
            </div>
          </motion.div>

          {/* Progress and Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Overall Progress */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Overall Progress</h3>
              <div className="relative">
                <div className="w-32 h-32 mx-auto">
                  <svg className="transform -rotate-90 w-32 h-32">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#2563eb"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - progress / 100)}`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">{progress}%</span>
                  </div>
                </div>
              </div>
              <p className="text-center text-gray-600 mt-4">Keep up the great work!</p>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Recommendations</h3>
                <button
                  onClick={handleAddRecommendation}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Add Recommended Step
                </button>
              </div>
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Path Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Choose Your Learning Path</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePathSelection('scratch')}
              className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-xl text-left text-white hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Code from Scratch</h3>
                  <p className="text-blue-100 mb-4">
                    Start from the basics with comprehensive video lectures and structured learning. 
                    Perfect for beginners wanting to build a strong foundation.
                  </p>
                  <div className="flex items-center text-blue-200">
                    <span className="font-medium">Start Learning</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePathSelection('direct')}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl text-left text-white hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Code className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Person Who Knows Coding</h3>
                  <p className="text-gray-300 mb-4">
                    Jump directly into real-world problems and hands-on projects. 
                    Ideal for those with coding experience looking to enhance skills.
                  </p>
                  <div className="flex items-center text-gray-400">
                    <span className="font-medium">Start Building</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.streaks}</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm text-gray-900">{stats.lastActive}</p>
              <p className="text-sm text-gray-600">Last Active</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <ArrowRight className="w-6 h-6 text-indigo-600" />
              </div>
              <p className="text-sm text-gray-900">{stats.nextUp}</p>
              <p className="text-sm text-gray-600">Next Up</p>
            </div>
          </div>
        </motion.div>

        {/* Resume Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Your Professional Resume</h2>
              <p className="text-gray-600">View and download your updated resume with completed tasks and achievements</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="w-4 h-4 text-green-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{completedTasks?.length || 0}</p>
              <p className="text-sm text-gray-600">Completed Tasks</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">{progress || 0}%</p>
              <p className="text-sm text-gray-600">Progress</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Star className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-lg font-bold text-gray-900">Expert</p>
              <p className="text-sm text-gray-600">Skill Level</p>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => navigate('/resume-builder')}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <FileText className="w-5 h-5" />
              <span>View Resume</span>
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
            >
              <User className="w-5 h-5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StudentCareerPath;
