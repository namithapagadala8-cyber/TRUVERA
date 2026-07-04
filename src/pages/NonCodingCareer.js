import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Briefcase, Users, Target, Clock, CheckCircle, AlertCircle, Code, FileText, Settings, BarChart, Zap, TrendingUp } from 'lucide-react';

const NonCodingCareer = () => {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState(null);

  const careerPaths = [
    {
      id: 'project-management',
      title: 'Project Management',
      description: 'Lead tech projects and coordinate development teams',
      icon: <Target className="w-8 h-8" />,
      color: 'from-blue-600 to-blue-700',
      tasks: [
        'Agile/Scrum methodologies',
        'Team coordination',
        'Project planning',
        'Stakeholder management'
      ],
      difficulty: 'Intermediate'
    },
    {
      id: 'product-management',
      title: 'Product Management',
      description: 'Define product vision and drive product strategy',
      icon: <Briefcase className="w-8 h-8" />,
      color: 'from-purple-600 to-purple-700',
      tasks: [
        'Product roadmapping',
        'User research',
        'Market analysis',
        'Feature prioritization'
      ],
      difficulty: 'Advanced'
    },
    {
      id: 'tech-sales',
      title: 'Technical Sales',
      description: 'Sell technology solutions to enterprise clients',
      icon: <Users className="w-8 h-8" />,
      color: 'from-green-600 to-green-700',
      tasks: [
        'Technical demonstrations',
        'Client consultations',
        'Solution architecture',
        'Sales pipeline management'
      ],
      difficulty: 'Intermediate'
    },
    {
      id: 'devops',
      title: 'DevOps & Infrastructure',
      description: 'Manage deployment pipelines and cloud infrastructure',
      icon: <Settings className="w-8 h-8" />,
      color: 'from-orange-600 to-orange-700',
      tasks: [
        'CI/CD pipelines',
        'Cloud services',
        'Monitoring & logging',
        'Automation scripts'
      ],
      difficulty: 'Advanced'
    }
  ];

  const tasks = [
    {
      id: 1,
      title: 'Create Project Timeline',
      description: 'Develop a comprehensive project timeline for a mobile app launch',
      category: 'Project Management',
      duration: '2 hours',
      difficulty: 'Beginner',
      completed: true,
      status: 'Completed'
    },
    {
      id: 2,
      title: 'User Research Report',
      description: 'Conduct user research and create a detailed report for a SaaS product',
      category: 'Product Management',
      duration: '4 hours',
      difficulty: 'Intermediate',
      completed: true,
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Technical Demo Script',
      description: 'Create a compelling technical demonstration script for cloud services',
      category: 'Technical Sales',
      duration: '3 hours',
      difficulty: 'Intermediate',
      completed: false,
      status: 'In Progress'
    },
    {
      id: 4,
      title: 'CI/CD Pipeline Setup',
      description: 'Design and document a CI/CD pipeline for a web application',
      category: 'DevOps',
      duration: '6 hours',
      difficulty: 'Advanced',
      completed: false,
      status: 'Pending'
    },
    {
      id: 5,
      title: 'Sprint Planning Session',
      description: 'Facilitate a sprint planning session for an agile team',
      category: 'Project Management',
      duration: '2 hours',
      difficulty: 'Intermediate',
      completed: false,
      status: 'Pending'
    },
    {
      id: 6,
      title: 'Product Requirements Document',
      description: 'Write a comprehensive PRD for a new software feature',
      category: 'Product Management',
      duration: '5 hours',
      difficulty: 'Advanced',
      completed: false,
      status: 'Pending'
    }
  ];

  const stats = {
    completed: 2,
    inProgress: 1,
    pending: 3,
    lastActive: '1 hour ago'
  };

  const handlePathSelection = (path) => {
    setSelectedPath(path);
  };

  const handleWorkspaceNavigation = () => {
    navigate('/missions-and-tasks');
  };

  const filteredTasks = selectedPath 
    ? tasks.filter(task => task.category === selectedPath.title)
    : tasks;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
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
              <button 
                onClick={() => alert('Career resources coming soon!')}
                className="text-gray-600 hover:text-gray-900"
                title="Career Resources"
              >
                <Briefcase className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">N</span>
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
          className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-white mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">Non-Coding Career Path</h2>
              <p className="text-teal-100 mb-6 max-w-2xl">
                Explore rewarding career opportunities in the tech industry that don't require coding. 
                Build skills in project management, product strategy, technical sales, and more.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Briefcase className="w-5 h-5 text-teal-200" />
                  <span>4 Career Paths</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  <span>Practical Tasks</span>
                </div>
              </div>
            </div>
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
              <Target className="w-16 h-16" />
            </div>
          </div>
        </motion.div>

        {/* Career Path Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Career Path</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerPaths.map((path, index) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                onClick={() => handlePathSelection(path)}
                className={`bg-gradient-to-br ${path.color} p-6 rounded-2xl text-white cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-200 ${
                  selectedPath?.id === path.id ? 'ring-4 ring-white ring-opacity-50' : ''
                }`}
              >
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  {path.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{path.title}</h4>
                <p className="text-sm text-white/80 mb-4">{path.description}</p>
                <div className="text-xs bg-white/20 rounded-full px-2 py-1 inline-block">
                  {path.difficulty}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tasks Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tasks Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedPath ? `${selectedPath.title} Tasks` : 'All Tasks'}
                </h3>
                <button
                  onClick={handleWorkspaceNavigation}
                  className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                >
                  <Code className="w-4 h-4" />
                  <span>Workspace</span>
                </button>
              </div>

              <div className="space-y-4">
                {filteredTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    whileHover={{ scale: 1.02 }}
                    className="border border-gray-200 rounded-lg p-4 hover:border-teal-300 hover:bg-teal-50 cursor-pointer transition-all duration-200"
                    onClick={handleWorkspaceNavigation}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{task.title}</h4>
                        <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            {task.duration}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                            {task.difficulty}
                          </span>
                          <span className="px-2 py-1 bg-teal-100 text-teal-700 rounded text-xs">
                            {task.category}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        {task.status === 'Completed' && (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        )}
                        {task.status === 'In Progress' && (
                          <AlertCircle className="w-6 h-6 text-yellow-500" />
                        )}
                        {task.status === 'Pending' && (
                          <div className="w-6 h-6 border-2 border-gray-300 rounded-full" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Selected Path Details */}
            {selectedPath && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">About {selectedPath.title}</h3>
                <p className="text-gray-700 mb-6">{selectedPath.description}</p>
                
                <h4 className="font-semibold text-gray-900 mb-3">Key Responsibilities:</h4>
                <ul className="space-y-2 mb-6">
                  {selectedPath.tasks.map((task, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <span className="text-gray-700">{task}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Difficulty Level:</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                    {selectedPath.difficulty}
                  </span>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Your Progress</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-bold text-green-600">{stats.completed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">In Progress</span>
                  <span className="font-bold text-yellow-600">{stats.inProgress}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending</span>
                  <span className="font-bold text-gray-600">{stats.pending}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-gray-600">Last Active</span>
                  <span className="font-bold text-gray-900">{stats.lastActive}</span>
                </div>
              </div>
            </motion.div>

            {/* Skills Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Skills Development</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Communication</span>
                    <span className="font-semibold text-teal-600">75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Leadership</span>
                    <span className="font-semibold text-teal-600">60%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Technical Knowledge</span>
                    <span className="font-semibold text-teal-600">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-teal-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleWorkspaceNavigation}
                  className="w-full bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors text-sm"
                >
                  Open Workspace
                </button>
                <button 
                  onClick={() => alert('Career resources coming soon!')}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  View Resources
                </button>
                <button 
                  onClick={() => alert('Career guidance feature coming soon!')}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                >
                  Career Guidance
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonCodingCareer;
