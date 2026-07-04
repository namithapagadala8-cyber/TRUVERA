import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Download, Upload, Edit3, Plus, X, Github, ExternalLink, Briefcase, Award, Code, BookOpen, Target, TrendingUp, User, Mail, Phone, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const { 
    completedTasks = [], 
    userName = 'John Doe', 
    userEmail = 'john.doe@example.com', 
    manualTasks: contextManualTasks = '', 
    setManualTasks = () => {}, 
    extraDetails = '', 
    setExtraDetails = () => {} 
  } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  const [manualTasksInput, setManualTasksInput] = useState(contextManualTasks || '');
  const [extraDescriptionInput, setExtraDescriptionInput] = useState(extraDetails || '');

  // Debug log
  console.log('ResumeBuilder - Context Data:', { completedTasks, userName, userEmail });

  const resumeData = {
    personal: {
      name: userName || 'Alex Johnson',
      title: 'Full Stack Developer',
      email: userEmail || 'alex.johnson@email.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      github: 'github.com/alexjohnson',
      portfolio: 'alexjohnson.dev'
    },
    summary: `Passionate and results-driven Full Stack Developer with ${completedTasks.length}+ completed projects demonstrating expertise in modern web technologies. Proven ability to deliver high-quality solutions and collaborate effectively in team environments. Seeking opportunities to leverage technical skills and creative problem-solving abilities to build innovative applications.`,
    skills: [
      'JavaScript', 'React', 'Node.js', 'Python', 'HTML5', 'CSS3',
      'MongoDB', 'Express.js', 'Git', 'REST APIs', 'TypeScript', 'Tailwind CSS'
    ],
    completedTasks: completedTasks.length > 0 ? completedTasks.map(task => ({
      title: task.title,
      description: `Successfully completed ${task.title} with a score of ${task.score}%. Demonstrated skills in ${task.category || 'Web Development'}.`,
      technologies: ['React', 'JavaScript', 'CSS', 'Node.js'], // Default technologies
      duration: task.duration || '2 hours',
      status: 'Completed',
      score: task.score,
      date: task.date
    })) : [
      {
        title: 'To-Do Application',
        description: 'Built a full-stack to-do application with React frontend and Node.js backend',
        technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
        duration: '2 weeks',
        status: 'Completed'
      },
      {
        title: 'REST API Development',
        description: 'Designed and implemented a RESTful API with authentication and CRUD operations',
        technologies: ['Node.js', 'Express', 'JWT', 'PostgreSQL'],
        duration: '1 week',
        status: 'Completed'
      }
    ],
    education: {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      year: '2020-2024',
      gpa: '3.8/4.0'
    }
  };

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: <User className="w-4 h-4" /> },
    { id: 'summary', label: 'Summary', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Code className="w-4 h-4" /> },
    { id: 'tasks', label: 'Projects', icon: <Target className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <Award className="w-4 h-4" /> }
  ];

  const handleDownload = () => {
    alert('Resume downloaded successfully!');
  };

  const handleSave = () => {
    // Save manual tasks and extra details to context
    setManualTasks(manualTasksInput);
    setExtraDetails(extraDescriptionInput);
    setIsEditing(false);
    alert('Resume updated successfully!');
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
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                <span>{isEditing ? 'Save' : 'Edit'}</span>
              </button>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">S</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Resume Sections</h3>
              <div className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {section.icon}
                    <span className="font-medium">{section.label}</span>
                  </button>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Progress</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Projects Completed</span>
                    <span className="font-semibold text-green-600">12</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Skills Mastered</span>
                    <span className="font-semibold text-blue-600">18</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Profile Strength</span>
                    <span className="font-semibold text-purple-600">85%</span>
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
                <div className="space-y-2">
                  <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                    <Github className="w-4 h-4" />
                    <span className="text-sm">GitHub Profile</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm">Portfolio</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              {/* AI Generated Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium">
                    AI Generated Resume
                  </div>
                  <span className="text-sm text-gray-500">Based on your completed tasks</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>Last updated: 2 hours ago</span>
                </div>
              </div>

              {/* Resume Content */}
              <div className="space-y-8">
                {/* Personal Information */}
                {activeSection === 'personal' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Personal Information</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={resumeData.personal.name}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Professional Title</label>
                        <input
                          type="text"
                          value={resumeData.personal.title}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={resumeData.personal.email}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                          type="tel"
                          value={resumeData.personal.phone}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                          type="text"
                          value={resumeData.personal.location}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">GitHub</label>
                        <input
                          type="text"
                          value={resumeData.personal.github}
                          disabled={!isEditing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Summary */}
                {activeSection === 'summary' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Professional Summary</h2>
                    <textarea
                      value={resumeData.summary}
                      disabled={!isEditing}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                    />
                  </div>
                )}

                {/* Skills */}
                {activeSection === 'skills' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Technical Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {activeSection === 'tasks' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Projects & Tasks</h2>
                    <div className="space-y-4">
                      {resumeData.completedTasks.map((task, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-gray-900">{task.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              task.status === 'Completed' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {task.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{task.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-1">
                              {task.technologies.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{task.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {activeSection === 'education' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Education</h2>
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900">{resumeData.education.degree}</h3>
                      <p className="text-gray-600">{resumeData.education.school}</p>
                      <p className="text-gray-500">{resumeData.education.year}</p>
                      <p className="text-gray-700">GPA: {resumeData.education.gpa}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Manual Tasks Addition (Top Edit Option) */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Manual Tasks
                </h3>
                <textarea
                  value={manualTasks}
                  onChange={(e) => setManualTasks(e.target.value)}
                  placeholder="Describe any additional projects or tasks you've completed manually..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Extra Description (Bottom Edit Option) */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Additional Information
                </h3>
                <textarea
                  value={extraDescription}
                  onChange={(e) => setExtraDescription(e.target.value)}
                  placeholder="Add certificates, hackathons, achievements, or other relevant experiences..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Recent Task Implementation Progress */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Recent Task Implementation Progress</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">To-Do Application</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">100%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">REST API Development</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">100%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">E-commerce Platform</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">75%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
