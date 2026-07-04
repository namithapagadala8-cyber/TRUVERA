import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, Users, Briefcase, Search, Filter, Download, Eye, Star, CheckCircle, AlertCircle, TrendingUp, Calendar, MapPin, Award } from 'lucide-react';

const CompanyDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [requireExperience, setRequireExperience] = useState(false);
  const [shortlistedCandidates, setShortlistedCandidates] = useState([]);

  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Mobile Developer',
    'DevOps Engineer',
    'Data Scientist',
    'UI/UX Designer',
    'Product Manager'
  ];

  const candidates = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Full Stack Developer',
      email: 'sarah.chen@email.com',
      experience: '3 years',
      location: 'San Francisco, CA',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      completedProjects: 12,
      rating: 4.8,
      availability: 'Immediate',
      matchScore: 92,
      hasCompletedProjects: true
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Frontend Developer',
      email: 'michael.rodriguez@email.com',
      experience: '2 years',
      location: 'New York, NY',
      skills: ['React', 'Vue.js', 'TypeScript', 'CSS'],
      completedProjects: 8,
      rating: 4.6,
      availability: '2 weeks',
      matchScore: 88,
      hasCompletedProjects: true
    },
    {
      id: 3,
      name: 'Emily Johnson',
      title: 'Backend Developer',
      email: 'emily.johnson@email.com',
      experience: '4 years',
      location: 'Austin, TX',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      completedProjects: 15,
      rating: 4.9,
      availability: '1 month',
      matchScore: 95,
      hasCompletedProjects: true
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Mobile Developer',
      email: 'david.kim@email.com',
      experience: '2 years',
      location: 'Seattle, WA',
      skills: ['React Native', 'iOS', 'Android', 'Flutter'],
      completedProjects: 6,
      rating: 4.5,
      availability: 'Immediate',
      matchScore: 85,
      hasCompletedProjects: false
    }
  ];

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRole = selectedRole === 'all' || candidate.title.toLowerCase().includes(selectedRole.toLowerCase());
    const matchesExperience = !requireExperience || candidate.hasCompletedProjects;
    return matchesSearch && matchesRole && matchesExperience;
  });

  const handleShortlist = (candidate) => {
    if (!shortlistedCandidates.find(c => c.id === candidate.id)) {
      setShortlistedCandidates([...shortlistedCandidates, candidate]);
    }
  };

  const handleViewDetails = (candidate) => {
    navigate('/company-candidate-details', { state: { candidate } });
  };

  const handleContactCandidate = (candidate) => {
    const subject = encodeURIComponent(`Truvera Interview Invitation - ${candidate.title}`);
    const body = encodeURIComponent(
      `Hi ${candidate.name},\n\nWe reviewed your Truvera profile and would like to connect for an interview.\n\nRole: ${candidate.title}\nCompany: [Your Company Name]\n\nPlease share your availability.\n\nThanks,\nHiring Team`
    );
    window.location.href = `mailto:${candidate.email}?subject=${subject}&body=${body}`;
  };

  const handleHireCandidate = (candidate) => {
    const subject = encodeURIComponent(`Truvera Offer Discussion - ${candidate.title}`);
    const body = encodeURIComponent(
      `Hi ${candidate.name},\n\nWe are impressed with your Truvera profile and would like to move forward with an offer discussion.\n\nRole: ${candidate.title}\nCompany: [Your Company Name]\n\nPlease let us know a good time to talk.\n\nThanks,\nHiring Team`
    );
    window.location.href = `mailto:${candidate.email}?subject=${subject}&body=${body}`;
  };

  const handleExportShortlist = () => {
    const data = shortlistedCandidates.map(c => ({
      name: c.name,
      title: c.title,
      experience: c.experience,
      location: c.location,
      skills: c.skills.join(', '),
      rating: c.rating,
      availability: c.availability
    }));
    
    const csv = [
      ['Name', 'Title', 'Experience', 'Location', 'Skills', 'Rating', 'Availability'],
      ...data.map(row => Object.values(row))
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shortlisted_candidates.csv';
    a.click();
  };

  const handleSmartMatches = () => {
    const aiMatches = candidates
      .filter(c => c.matchScore >= 90)
      .sort((a, b) => b.matchScore - a.matchScore);
    
    setShortlistedCandidates(aiMatches);
  };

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
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 text-white mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">Company Dashboard</h2>
              <p className="text-gray-300 mb-6 max-w-2xl">
                Find exceptional talent for your team. Browse through pre-vetted candidates 
                with verified skills and completed projects.
              </p>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-blue-400" />
                  <span>{candidates.length} Available Candidates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span>Avg. Rating: 4.7</span>
                </div>
              </div>
            </div>
            <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
              <Briefcase className="w-16 h-16" />
            </div>
          </div>
        </motion.div>

        {/* Role Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-6">Define Your Requirements</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role/Category Needed
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Roles</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Candidates
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, skills, or title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={requireExperience}
                onChange={(e) => setRequireExperience(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700">
                Only show candidates with completed projects
              </span>
            </label>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8"
        >
          <button
            onClick={handleExportShortlist}
            disabled={shortlistedCandidates.length === 0}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span>Export Shortlist ({shortlistedCandidates.length})</span>
          </button>
          
          <button
            onClick={handleSmartMatches}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            <Star className="w-4 h-4" />
            <span>Get Smart Matches</span>
          </button>

          <div className="flex items-center space-x-2 text-gray-600">
            <Filter className="w-4 h-4" />
            <span className="text-sm">
              {filteredCandidates.length} candidates found
            </span>
          </div>
        </motion.div>

        {/* Candidates Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-lg">
                      {candidate.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{candidate.name}</h3>
                    <p className="text-gray-600">{candidate.title}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 mb-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold">{candidate.rating}</span>
                  </div>
                  <div className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                    {candidate.availability}
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Briefcase className="w-4 h-4" />
                    <span>{candidate.experience}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{candidate.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4" />
                    <span>{candidate.completedProjects} projects</span>
                  </div>
                  {candidate.hasCompletedProjects && (
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-green-600">Verified</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {candidate.skills.slice(0, 4).map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                  {candidate.skills.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                      +{candidate.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="text-sm text-gray-600">Match Score:</div>
                  <div className="flex items-center space-x-1">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" 
                        style={{ width: `${candidate.matchScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-purple-600">
                      {candidate.matchScore}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleShortlist(candidate)}
                    disabled={shortlistedCandidates.find(c => c.id === candidate.id)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {shortlistedCandidates.find(c => c.id === candidate.id) ? 'Shortlisted' : 'Shortlist'}
                  </button>
                  <button
                    onClick={() => handleViewDetails(candidate)}
                    className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View Resume</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3">
                <button
                  onClick={() => handleContactCandidate(candidate)}
                  className="px-3 py-1 bg-white border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors text-sm"
                >
                  Contact
                </button>
                <button
                  onClick={() => handleHireCandidate(candidate)}
                  className="px-3 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors text-sm"
                >
                  Hire
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCandidates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No candidates found</h3>
            <p className="text-gray-600">
              Try adjusting your filters or search criteria to find more candidates.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CompanyDashboard;
