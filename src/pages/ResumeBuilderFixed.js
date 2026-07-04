import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  GraduationCap, ArrowLeft, Download, Edit3, User, Mail, Phone, MapPin, 
  Briefcase, Award, Code, Target, TrendingUp, Calendar, 
  Github, Globe, Plus, Trash2, CheckCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const ResumeBuilderFixed = () => {
  const navigate = useNavigate();
  const { 
    completedTasks = [], 
    userName = 'John Doe', 
    userEmail = 'john.doe@example.com',
    progress = 0,
    manualTasks = [],
    setManualTasks,
    extraDetails = '',
    setExtraDetails
  } = useApp();
  
  const [isManualEditing, setIsManualEditing] = useState(false);
  const [isHighlightsEditing, setIsHighlightsEditing] = useState(false);
  const [manualTaskDraft, setManualTaskDraft] = useState({
    title: '',
    description: '',
    technologies: '',
    duration: ''
  });
  const [extraDetailsDraft, setExtraDetailsDraft] = useState(extraDetails || '');

  const manualTaskList = Array.isArray(manualTasks) ? manualTasks : [];
  const totalProjects = completedTasks.length + manualTaskList.length;

  const autoProjects = completedTasks.map((task) => ({
    title: task.title,
    description: `Successfully completed ${task.title} with a score of ${task.score || 85}%.`,
    technologies: ['React', 'JavaScript', 'CSS', 'Node.js'],
    duration: task.duration || '2 hours',
    status: 'Completed',
    score: task.score || 85,
    date: task.date || new Date().toISOString().split('T')[0]
  }));

  const manualProjects = manualTaskList.map((task) => ({
    title: task.title,
    description: task.description || 'Manually added project experience.',
    technologies: Array.isArray(task.technologies) && task.technologies.length > 0
      ? task.technologies
      : ['Manual'],
    duration: task.duration || 'Self-paced',
    status: 'Manual',
    score: task.score,
    date: task.date
  }));

  const projectEntries = [...autoProjects, ...manualProjects];

  const resumeData = {
    personal: {
      name: userName,
      title: 'Full Stack Developer',
      email: userEmail,
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      github: 'github.com/johndoe',
      portfolio: 'johndoe.dev'
    },
    summary: `Passionate and results-driven Full Stack Developer with ${totalProjects} completed projects demonstrating expertise in modern web technologies. Proven ability to deliver high-quality solutions and collaborate effectively in team environments.`,
    skills: [
      'JavaScript', 'React', 'Node.js', 'Python', 'HTML5', 'CSS3',
      'MongoDB', 'Express.js', 'Git', 'REST APIs', 'TypeScript', 'Tailwind CSS'
    ],
    completedTasks: projectEntries,
    education: {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      year: '2020-2024',
      gpa: '3.8/4.0'
    }
  };

  const handleDownload = () => {
    alert('Resume downloaded successfully! (PDF download feature coming soon)');
  };

  const handleToggleManualEdit = () => {
    setIsManualEditing((prev) => !prev);
  };

  const handleToggleHighlightsEdit = () => {
    if (isHighlightsEditing) {
      setExtraDetails(extraDetailsDraft.trim());
    } else {
      setExtraDetailsDraft(extraDetails || '');
    }

    setIsHighlightsEditing((prev) => !prev);
  };

  const handleAddManualTask = () => {
    if (!manualTaskDraft.title.trim()) {
      return;
    }

    const technologies = manualTaskDraft.technologies
      .split(',')
      .map((tech) => tech.trim())
      .filter(Boolean);

    const newTask = {
      id: Date.now(),
      title: manualTaskDraft.title.trim(),
      description: manualTaskDraft.description.trim(),
      technologies,
      duration: manualTaskDraft.duration.trim()
    };

    setManualTasks([...manualTaskList, newTask]);
    setManualTaskDraft({
      title: '',
      description: '',
      technologies: '',
      duration: ''
    });
  };

  const handleRemoveManualTask = (taskId) => {
    setManualTasks(manualTaskList.filter((task) => task.id !== taskId));
  };

  const progressItems = projectEntries.slice(0, 3).map((task) => ({
    title: task.title,
    percent: Math.min(100, Math.max(30, task.score || (task.status === 'Manual' ? 80 : 100)))
  }));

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
                <h1 className="text-xl font-bold text-blue-900">Resume Builder</h1>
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
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Resume Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Resume Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-6">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{resumeData.personal.name}</h2>
                  <p className="text-xl mb-4 text-blue-100">{resumeData.personal.title}</p>
                  <div className="space-y-2 text-blue-100">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>{resumeData.personal.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{resumeData.personal.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{resumeData.personal.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="space-y-2 mb-4">
                  <a href={`https://${resumeData.personal.github}`} className="flex items-center space-x-1 text-blue-100 hover:text-white">
                    <Github className="w-4 h-4" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a href={`https://${resumeData.personal.portfolio}`} className="flex items-center space-x-1 text-blue-100 hover:text-white">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">Portfolio</span>
                  </a>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full">
                  <span className="text-sm font-medium">Available for work</span>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Content */}
          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm font-semibold text-gray-900">AI Generated Resume</span>
              </div>
              <p className="text-sm text-gray-500">Built automatically from verified tasks and activity</p>
            </div>
            {/* Quick Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8 pb-6 border-b border-gray-200">
              <div className="text-center">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-lg font-bold text-gray-900">{totalProjects}</p>
                <p className="text-xs text-gray-600">Projects</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-lg font-bold text-gray-900">{progress}%</p>
                <p className="text-xs text-gray-600">Progress</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <p className="text-lg font-bold text-gray-900">5</p>
                <p className="text-xs text-gray-600">Awards</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-lg font-bold text-gray-900">2024</p>
                <p className="text-xs text-gray-600">Since</p>
              </div>
            </div>

            {/* Manual Tasks (Top Edit Option) */}
            <section className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Plus className="w-4 h-4 mr-2 text-blue-600" />
                  Manual Tasks
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleToggleManualEdit}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>{isManualEditing ? 'Done' : 'Edit'}</span>
                  </button>
                  {isManualEditing && (
                    <button
                      onClick={handleAddManualTask}
                      disabled={!manualTaskDraft.title.trim()}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Task</span>
                    </button>
                  )}
                </div>
              </div>

              {isManualEditing && (
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Task title"
                    value={manualTaskDraft.title}
                    onChange={(e) => setManualTaskDraft({ ...manualTaskDraft, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g., 2 weeks)"
                    value={manualTaskDraft.duration}
                    onChange={(e) => setManualTaskDraft({ ...manualTaskDraft, duration: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Technologies (comma separated)"
                    value={manualTaskDraft.technologies}
                    onChange={(e) => setManualTaskDraft({ ...manualTaskDraft, technologies: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
                  />
                  <textarea
                    placeholder="Brief description"
                    value={manualTaskDraft.description}
                    onChange={(e) => setManualTaskDraft({ ...manualTaskDraft, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 md:col-span-2"
                  />
                </div>
              )}

              {manualTaskList.length > 0 ? (
                <div className="space-y-3">
                  {manualTaskList.map((task) => (
                    <div key={task.id || task.title} className="border border-blue-100 bg-blue-50/60 rounded-lg p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-semibold text-gray-900">{task.title}</h4>
                          {task.description && (
                            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                          )}
                          <div className="flex flex-wrap gap-2 mt-2">
                            {(Array.isArray(task.technologies) ? task.technologies : []).map((tech) => (
                              <span key={tech} className="px-2 py-1 bg-white text-blue-700 rounded text-xs">
                                {tech}
                              </span>
                            ))}
                            {task.duration && (
                              <span className="px-2 py-1 bg-white text-gray-600 rounded text-xs">
                                {task.duration}
                              </span>
                            )}
                          </div>
                        </div>
                        {isManualEditing && (
                          <button
                            onClick={() => handleRemoveManualTask(task.id)}
                            className="text-gray-500 hover:text-red-600 transition-colors"
                            title="Remove task"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-600">Add any manually completed projects to strengthen your resume.</p>
              )}
            </section>
            {/* Summary */}
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <User className="w-5 h-5 mr-2 text-blue-600" />
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
            </section>

            {/* Skills */}
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <Code className="w-5 h-5 mr-2 text-blue-600" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Completed Projects */}
            <section className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-600" />
                Completed Projects ({totalProjects})
              </h3>
              <div className="space-y-4">
                {resumeData.completedTasks.map((project, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{project.title}</h4>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        {project.status && (
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              project.status === 'Manual'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {project.status}
                          </span>
                        )}
                        {project.date && (
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{project.date}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.score && (
                        <span className="text-sm font-medium text-green-600">
                          Score: {project.score}%
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {resumeData.completedTasks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Target className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No completed tasks yet. Complete some tasks or add manual projects to see them here.</p>
                  </div>
                )}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                Education
              </h3>
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-semibold text-gray-900">{resumeData.education.degree}</h4>
                <p className="text-gray-700">{resumeData.education.school}</p>
                <p className="text-sm text-gray-500">{resumeData.education.year} - GPA: {resumeData.education.gpa}</p>
              </div>
            </section>

            {/* Additional Highlights (Bottom Edit Option) */}
            <section className="mt-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
                  Hackathons & Certificates
                </h3>
                <button
                  onClick={handleToggleHighlightsEdit}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>{isHighlightsEditing ? 'Save' : 'Edit'}</span>
                </button>
              </div>
              {isHighlightsEditing ? (
                <textarea
                  value={extraDetailsDraft}
                  onChange={(e) => setExtraDetailsDraft(e.target.value)}
                  rows={4}
                  placeholder="Add certificates, hackathons, awards, or other notable participation..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-700 whitespace-pre-line">
                  {extraDetails || 'Add certificates, hackathons, or extra achievements to strengthen your profile.'}
                </p>
              )}
            </section>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="font-semibold text-gray-900 mb-4">Recent Task Implementation Progress</h3>
            {progressItems.length > 0 ? (
              <div className="space-y-3">
                {progressItems.map((item) => (
                  <div key={item.title} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{item.title}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">{item.percent}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">No recent tasks yet.</p>
            )}
          </motion.div>

          <div className="lg:col-span-2 grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{totalProjects}</span>
              </div>
              <h3 className="font-semibold text-gray-900">Completed Tasks</h3>
              <p className="text-sm text-gray-600 mt-1">Projects finished</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{progress}%</span>
              </div>
              <h3 className="font-semibold text-gray-900">Progress</h3>
              <p className="text-sm text-gray-600 mt-1">Overall completion</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-2xl font-bold text-gray-900">Resume</span>
              </div>
              <h3 className="font-semibold text-gray-900">Ready</h3>
              <p className="text-sm text-gray-600 mt-1">Download available</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderFixed;
