import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Code, Target, Clock, Star, CheckCircle, AlertCircle, Trophy, Zap, Filter, Search, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MissionsAndTasks = () => {
  const navigate = useNavigate();
  const { setActiveTask, completedTasks, setCompletedTasks } = useApp();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);

  const levels = ['all', 'beginner', 'intermediate', 'advanced', 'expert'];

  const tasks = [
    {
      id: 1,
      title: 'Build a To-Do App',
      description: 'Create a fully functional to-do application with CRUD operations',
      level: 'beginner',
      category: 'Web Development',
      duration: '2 hours',
      points: 100,
      completed: true,
      rating: 4.5,
      tags: ['React', 'JavaScript', 'CSS'],
      difficulty: 1
    },
    {
      id: 2,
      title: 'REST API Development',
      description: 'Design and implement a RESTful API with authentication',
      level: 'intermediate',
      category: 'Backend Development',
      duration: '4 hours',
      points: 200,
      completed: false,
      rating: 4.8,
      tags: ['Node.js', 'Express', 'MongoDB'],
      difficulty: 2
    },
    {
      id: 3,
      title: 'E-commerce Platform',
      description: 'Build a complete e-commerce platform with payment integration',
      level: 'advanced',
      category: 'Full Stack',
      duration: '8 hours',
      points: 500,
      completed: false,
      rating: 4.9,
      tags: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
      difficulty: 3
    },
    {
      id: 4,
      title: 'Data Visualization Dashboard',
      description: 'Create interactive dashboards with real-time data visualization',
      level: 'intermediate',
      category: 'Data Science',
      duration: '3 hours',
      points: 250,
      completed: false,
      rating: 4.6,
      tags: ['D3.js', 'React', 'Charts'],
      difficulty: 2
    },
    {
      id: 5,
      title: 'Machine Learning Model',
      description: 'Implement and train a machine learning model for predictions',
      level: 'expert',
      category: 'AI/ML',
      duration: '12 hours',
      points: 1000,
      completed: false,
      rating: 5.0,
      tags: ['Python', 'TensorFlow', 'Scikit-learn'],
      difficulty: 4
    },
    {
      id: 6,
      title: 'Mobile App Development',
      description: 'Build a cross-platform mobile application',
      level: 'intermediate',
      category: 'Mobile Development',
      duration: '6 hours',
      points: 300,
      completed: true,
      rating: 4.4,
      tags: ['React Native', 'JavaScript'],
      difficulty: 2
    }
  ];

  const filteredTasks = tasks.filter(task => {
    const matchesLevel = selectedLevel === 'all' || task.level === selectedLevel;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesLevel && matchesSearch;
  });

  const getLevelColor = (level) => {
    switch(level) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-orange-100 text-orange-700';
      case 'expert': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyStars = (difficulty) => {
    return Array.from({ length: 4 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < difficulty ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    // Set the active task in context with all necessary details
    setActiveTask({
      id: task.id,
      title: task.title,
      type: task.category,
      difficulty: task.level,
      overview: task.description,
      requirements: [
        `Build a functional ${task.title.toLowerCase()}`,
        `Follow best practices for ${task.category}`,
        `Implement proper error handling`,
        `Add appropriate testing`
      ],
      hints: [
        `Start with the basic structure`,
        `Focus on core functionality first`,
        `Consider user experience`,
        `Test thoroughly before submission`
      ],
      examples: [
        { input: 'User data', output: 'Success or error response' },
        { input: 'Component events', output: 'Updated state and UI' }
      ],
      notes: `This ${task.level} level task should take approximately ${task.duration}. Focus on clean code and proper documentation.`,
      tags: task.tags,
      points: task.points,
      duration: task.duration
    });
    navigate('/code-workspace');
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
              <button 
                onClick={() => navigate('/code-workspace')}
                className="text-gray-600 hover:text-gray-900"
                title="Workspace"
              >
                <Target className="w-5 h-5" />
              </button>
              <button 
                onClick={() => navigate('/resume-builder')}
                className="text-gray-600 hover:text-gray-900"
                title="Resume Builder"
              >
                <FileText className="w-5 h-5" />
              </button>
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
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 text-white mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">Missions & Tasks</h2>
              <p className="text-gray-300 mb-6 max-w-2xl">
                Take on real-world challenges and build your portfolio. 
                Complete tasks to earn points and unlock new opportunities.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                  <span>{tasks.filter(t => t.completed).length}/{tasks.length} Completed</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <span>{tasks.filter(t => t.completed).reduce((sum, t) => sum + t.points, 0)} Points Earned</span>
                </div>
              </div>
            </div>
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
              <Target className="w-16 h-16" />
            </div>
          </div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-900">Filter by Level:</span>
              <div className="flex space-x-2">
                {levels.map(level => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedLevel === level
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </motion.div>

        {/* Tasks Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              onClick={() => handleTaskClick(task)}
              className="bg-white rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{task.title}</h3>
                    {task.completed && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <p className="text-gray-600 mb-3">{task.description}</p>
                  
                  <div className="flex items-center space-x-4 mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(task.level)}`}>
                      {task.level.charAt(0).toUpperCase() + task.level.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500">{task.category}</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{task.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-1">
                      {getDifficultyStars(task.difficulty)}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600">{task.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Trophy className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-semibold text-blue-600">{task.points} pts</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {task.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <button 
                  onClick={() => handleTaskClick(task)}
                  className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <span>{task.completed ? 'Review' : 'Start Task'}</span>
                  <Code className="w-4 h-4" />
                </button>
                {!task.completed && (
                  <span className="text-sm text-gray-500">
                    <AlertCircle className="w-4 h-4 inline mr-1" />
                    New
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search terms to find more tasks.
            </p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6 mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h3 className="text-xl font-bold text-gray-900">Ready to showcase your work?</h3>
            <p className="text-gray-600 mt-1">
              Build your AI-powered resume from completed tasks and manual achievements.
            </p>
          </div>
          <button
            onClick={() => navigate('/resume-builder')}
            className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Go to Resume Builder</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default MissionsAndTasks;
