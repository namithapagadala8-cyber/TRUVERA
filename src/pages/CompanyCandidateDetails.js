import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Download, Mail, Phone, MapPin, Star, CheckCircle, Briefcase, Award, Calendar, Github, ExternalLink, Code, Target, AlertCircle } from 'lucide-react';

const CompanyCandidateDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    const defaultCandidate = {
      id: 1,
      name: 'Sarah Chen',
      title: 'Full Stack Developer',
      experience: '3 years',
      location: 'San Francisco, CA',
      email: 'sarah.chen@email.com',
      phone: '+1 (555) 123-4567',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS', 'TypeScript', 'GraphQL'],
      completedProjects: 12,
      rating: 4.8,
      availability: 'Immediate',
      matchScore: 92,
      hasCompletedProjects: true,
      summary: 'Passionate full stack developer with expertise in React, Node.js, and cloud technologies. Completed 12+ projects focusing on web applications, REST APIs, and responsive design.',
      projects: [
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
        },
        {
          title: 'E-commerce Platform',
          description: 'Developed a complete e-commerce platform with payment integration',
          technologies: ['React', 'Stripe', 'Node.js', 'MongoDB'],
          duration: '3 weeks',
          status: 'In Progress'
        }
      ],
      education: {
        degree: 'Bachelor of Science in Computer Science',
        school: 'University of Technology',
        year: '2020-2024',
        gpa: '3.8/4.0'
      },
      certificates: ['AWS Certified Developer', 'Google Cloud Professional', 'MongoDB Certified Developer'],
      achievements: ['Hackathon Winner 2023', 'Open Source Contributor', 'Tech Blog Author']
    };

    const incoming = location.state?.candidate;
    if (incoming) {
      setCandidate({
        ...defaultCandidate,
        ...incoming,
        skills: Array.isArray(incoming.skills) ? incoming.skills : defaultCandidate.skills,
        projects: Array.isArray(incoming.projects) ? incoming.projects : defaultCandidate.projects,
        education: incoming.education || defaultCandidate.education,
        certificates: Array.isArray(incoming.certificates) ? incoming.certificates : defaultCandidate.certificates,
        achievements: Array.isArray(incoming.achievements) ? incoming.achievements : defaultCandidate.achievements
      });
    } else {
      setCandidate(defaultCandidate);
    }
  }, [location.state]);

  const handleDownloadResume = () => {
    alert('Resume downloaded successfully!');
  };

  const handleContactCandidate = () => {
    const subject = encodeURIComponent(`Truvera Interview Invitation - ${candidate.title}`);
    const body = encodeURIComponent(
      `Hi ${candidate.name},\n\nWe reviewed your Truvera profile and would like to connect for an interview.\n\nRole: ${candidate.title}\nCompany: [Your Company Name]\n\nPlease share your availability.\n\nThanks,\nHiring Team`
    );
    window.location.href = `mailto:${candidate.email}?subject=${subject}&body=${body}`;
  };

  const handleHireCandidate = () => {
    const subject = encodeURIComponent(`Truvera Offer Discussion - ${candidate.title}`);
    const body = encodeURIComponent(
      `Hi ${candidate.name},\n\nWe are impressed with your Truvera profile and would like to move forward with an offer discussion.\n\nRole: ${candidate.title}\nCompany: [Your Company Name]\n\nPlease let us know a good time to talk.\n\nThanks,\nHiring Team`
    );
    window.location.href = `mailto:${candidate.email}?subject=${subject}&body=${body}`;
  };

  if (!candidate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Candidate Not Found</h2>
          <p className="text-gray-600 mb-4">Please go back and select a candidate from the dashboard.</p>
          <button
            onClick={() => navigate('/company-dashboard')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const resumeSections = [
    { id: 'resume-summary', label: 'Summary' },
    { id: 'resume-skills', label: 'Skills' },
    { id: 'resume-projects', label: 'Projects' },
    { id: 'resume-education', label: 'Education' },
    { id: 'resume-certificates', label: 'Certificates' },
    { id: 'resume-achievements', label: 'Achievements' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/company-dashboard')}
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
                onClick={() => navigate('/profile')}
                className="text-gray-600 hover:text-gray-900"
                title="Profile Settings"
              >
                <Briefcase className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">C</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Candidate Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-3xl">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{candidate.name}</h2>
                <p className="text-xl text-gray-600 mb-4">{candidate.title}</p>
                <div className="flex items-center space-x-6 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>{candidate.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>{candidate.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{candidate.location}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-right space-y-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="text-2xl font-bold text-gray-900">{candidate.rating}</span>
              </div>
              <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                {candidate.availability}
              </div>
              <div className="text-sm text-gray-600">
                Match Score: <span className="font-bold text-purple-600">{candidate.matchScore}%</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Full Resume (Categorized)</h3>
              <p className="text-sm text-gray-600 mt-1">
                Review the candidate resume by category.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {resumeSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-100"
                >
                  {section.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Summary */}
            <motion.div
              id="resume-summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Summary</h3>
              <p className="text-gray-700 leading-relaxed">{candidate.summary}</p>
            </motion.div>

            {/* Skills */}
            <motion.div
              id="resume-skills"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Projects */}
            <motion.div
              id="resume-projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Completed Projects</h3>
              <div className="space-y-4">
                {candidate.projects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{project.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        project.status === 'Completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{project.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div
              id="resume-education"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Education</h3>
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900">{candidate.education.degree}</h4>
                <p className="text-gray-600">{candidate.education.school}</p>
                <p className="text-gray-500">{candidate.education.year}</p>
                <p className="text-gray-700">GPA: {candidate.education.gpa}</p>
              </div>
            </motion.div>

            {/* Certificates */}
            <motion.div
              id="resume-certificates"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Certificates</h3>
              <div className="space-y-2">
                {candidate.certificates.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-700">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              id="resume-achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Achievements</h3>
              <div className="space-y-2">
                {candidate.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-semibold">{candidate.experience}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Projects</span>
                  <span className="font-semibold">{candidate.completedProjects}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-semibold">{candidate.rating}/5.0</span>
                </div>
                {candidate.hasCompletedProjects && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Verified</span>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleContactCandidate}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Contact Candidate
                </button>
                <button
                  onClick={handleHireCandidate}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors"
                >
                  Hire Candidate
                </button>
                <button
                  onClick={handleDownloadResume}
                  className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>
              </div>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Portfolio</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                  <Github className="w-4 h-4" />
                  <span className="text-sm">GitHub Profile</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                  <ExternalLink className="w-4 h-4" />
                  <span className="text-sm">Portfolio Website</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyCandidateDetails;
