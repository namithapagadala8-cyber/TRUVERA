import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Play, BookOpen, Clock, CheckCircle, ArrowRight, ArrowLeft, Monitor, FileText, Code, Lock, Unlock } from 'lucide-react';

const CodeFromScratch = () => {
  const navigate = useNavigate();
  const [selectedTopic, setSelectedTopic] = useState('JavaScript Fundamentals');
  const [currentModule, setCurrentModule] = useState(1);
  const [expandedSection, setExpandedSection] = useState(null);

  const topics = [
    'JavaScript Fundamentals',
    'React Basics',
    'Node.js Essentials',
    'Database Design',
    'API Development',
    'Frontend Frameworks'
  ];

  const roadmap = [
    {
      id: 1,
      title: 'Getting Started',
      description: 'Introduction to programming concepts',
      duration: '2 hours',
      modules: [
        { title: 'What is Programming?', duration: '15 min', completed: true },
        { title: 'Setting Up Your Environment', duration: '20 min', completed: true },
        { title: 'Your First Code', duration: '25 min', completed: false },
        { title: 'Understanding Syntax', duration: '30 min', completed: false }
      ]
    },
    {
      id: 2,
      title: 'Core Concepts',
      description: 'Fundamental programming principles',
      duration: '4 hours',
      modules: [
        { title: 'Variables and Data Types', duration: '45 min', completed: false },
        { title: 'Control Structures', duration: '60 min', completed: false },
        { title: 'Functions and Methods', duration: '50 min', completed: false },
        { title: 'Error Handling', duration: '35 min', completed: false }
      ]
    },
    {
      id: 3,
      title: 'Advanced Topics',
      description: 'Building complex applications',
      duration: '6 hours',
      modules: [
        { title: 'Object-Oriented Programming', duration: '90 min', completed: false, locked: true },
        { title: 'Async Programming', duration: '75 min', completed: false, locked: true },
        { title: 'Testing and Debugging', duration: '60 min', completed: false, locked: true },
        { title: 'Performance Optimization', duration: '45 min', completed: false, locked: true }
      ]
    }
  ];

  const videoLectures = [
    {
      id: 1,
      title: 'Introduction to JavaScript',
      thumbnail: '📹',
      duration: '15:30',
      views: '1.2K',
      level: 'Beginner',
      description: 'Learn the basics of JavaScript programming'
    },
    {
      id: 2,
      title: 'Variables and Data Types',
      thumbnail: '📊',
      duration: '22:45',
      views: '980',
      level: 'Beginner',
      description: 'Understanding variables, strings, numbers, and more'
    },
    {
      id: 3,
      title: 'Control Flow and Loops',
      thumbnail: '🔄',
      duration: '28:15',
      views: '756',
      level: 'Beginner',
      description: 'Master if statements, for loops, and while loops'
    },
    {
      id: 4,
      title: 'Functions and Scope',
      thumbnail: '⚡',
      duration: '35:20',
      views: '623',
      level: 'Intermediate',
      description: 'Deep dive into functions and variable scope'
    }
  ];

  const handleModuleClick = (moduleId, moduleIndex) => {
    const module = roadmap.find(r => r.id === moduleId);
    if (module && module.modules[moduleIndex] && !module.modules[moduleIndex].locked) {
      setCurrentModule(moduleId);
      navigate('/code-workspace');
    }
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/student-career-path')}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-blue-900">Truvera</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {topics.map(topic => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">Code from Scratch</h2>
              <p className="text-blue-100 mb-6 max-w-2xl">
                Master {selectedTopic} through comprehensive video lectures and hands-on practice. 
                Your complete roadmap from zero to hero.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>12 Modules</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>24 Hours</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Certificate</span>
                </div>
              </div>
            </div>
            <div className="w-32 h-32 bg-white/20 rounded-2xl flex items-center justify-center">
              <Code className="w-16 h-16" />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Video Lectures */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Video Lectures</h3>
              <div className="space-y-4">
                {videoLectures.map((lecture, index) => (
                  <motion.div
                    key={lecture.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all"
                    onClick={() => navigate('/code-workspace')}
                  >
                    <div className="w-20 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                      {lecture.thumbnail}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{lecture.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{lecture.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          {lecture.duration}
                        </span>
                        <span>{lecture.views} views</span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                          {lecture.level}
                        </span>
                      </div>
                    </div>
                    <Play className="w-8 h-8 text-blue-600" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Complete Roadmap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">Complete Roadmap</h3>
              <div className="space-y-4">
                {roadmap.map((section, index) => (
                  <div key={section.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          section.id === 1 ? 'bg-green-100 text-green-600' :
                          section.id === 2 ? 'bg-yellow-100 text-yellow-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          {section.id === 1 ? <CheckCircle className="w-4 h-4" /> :
                           section.id === 2 ? <Clock className="w-4 h-4" /> :
                           <Lock className="w-4 h-4" />}
                        </div>
                        <div className="text-left">
                          <h4 className="font-semibold text-gray-900">{section.title}</h4>
                          <p className="text-sm text-gray-600">{section.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">{section.duration}</span>
                        <ArrowRight className={`w-4 h-4 text-gray-400 transform transition-transform ${
                          expandedSection === section.id ? 'rotate-90' : ''
                        }`} />
                      </div>
                    </button>
                    
                    {expandedSection === section.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="border-t border-gray-200 p-4 space-y-2"
                      >
                        {section.modules.map((module, moduleIndex) => (
                          <button
                            key={moduleIndex}
                            onClick={() => handleModuleClick(section.id, moduleIndex)}
                            disabled={module.locked}
                            className={`w-full text-left p-3 rounded-lg flex items-center justify-between ${
                              module.locked 
                                ? 'bg-gray-50 text-gray-400 cursor-not-allowed' 
                                : 'bg-white border border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center space-x-3">
                              {module.locked ? (
                                <Lock className="w-4 h-4" />
                              ) : module.completed ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              ) : (
                                <Play className="w-4 h-4 text-blue-600" />
                              )}
                              <span className={module.completed ? 'line-through' : ''}>
                                {module.title}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500">{module.duration}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Overview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Your Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Overall Progress</span>
                    <span className="font-semibold text-blue-600">25%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">3</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">9</p>
                    <p className="text-sm text-gray-600">Remaining</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/missions-and-tasks')}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Practice Problems
                </button>
                <button
                  onClick={() => navigate('/code-workspace')}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  Open Workspace
                </button>
                <button 
                  onClick={() => alert('Notes downloaded successfully!')}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  Download Notes
                </button>
              </div>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Resources</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm">Course Notes</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                  <Monitor className="w-4 h-4" />
                  <span className="text-sm">Live Sessions</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-sm">Additional Reading</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeFromScratch;
