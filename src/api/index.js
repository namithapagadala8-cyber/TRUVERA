// Simple API mock for frontend-backend connection
// In a real application, this would connect to a actual backend server

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Mock data storage
let mockUsers = [
  {
    id: 1,
    email: 'student@example.com',
    password: 'password123',
    role: 'student',
    name: 'John Student',
    progress: 35,
    completedTasks: [
      { id: 1, title: 'HTML5 Semantic Layout', date: '2023-10-15', score: 95 },
      { id: 2, title: 'CSS Flexbox Mastery', date: '2023-10-18', score: 88 }
    ]
  },
  {
    id: 2,
    email: 'company@example.com',
    password: 'password123',
    role: 'company',
    name: 'Tech Company Inc'
  },
  {
    id: 3,
    email: 'noncoding@example.com',
    password: 'password123',
    role: 'non-coding',
    name: 'Jane Manager'
  }
];

let mockTasks = [
  {
    id: 1,
    title: 'Build a To-Do App',
    description: 'Create a fully functional to-do application with CRUD operations',
    level: 'beginner',
    category: 'Web Development',
    duration: '2 hours',
    points: 100,
    tags: ['React', 'JavaScript', 'CSS']
  },
  {
    id: 2,
    title: 'REST API Development',
    description: 'Design and implement a RESTful API with authentication',
    level: 'intermediate',
    category: 'Backend Development',
    duration: '4 hours',
    points: 200,
    tags: ['Node.js', 'Express', 'MongoDB']
  }
];

let mockCandidates = [
  {
    id: 1,
    name: 'Sarah Chen',
    title: 'Full Stack Developer',
    experience: '3 years',
    location: 'San Francisco, CA',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    completedProjects: 12,
    rating: 4.8,
    availability: 'Immediate',
    matchScore: 92
  }
];

// API Functions
export const api = {
  // Authentication
  login: async (email, password) => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return {
        success: true,
        user: userWithoutPassword,
        token: 'mock-jwt-token'
      };
    }
    return {
      success: false,
      error: 'Invalid credentials'
    };
  },

  register: async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = {
      id: mockUsers.length + 1,
      ...userData,
      progress: 0,
      completedTasks: []
    };
    
    mockUsers.push(newUser);
    const { password, ...userWithoutPassword } = newUser;
    
    return {
      success: true,
      user: userWithoutPassword,
      token: 'mock-jwt-token'
    };
  },

  // User Profile
  getUserProfile: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  },

  updateUserProfile: async (userId, updates) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
      const { password, ...userWithoutPassword } = mockUsers[userIndex];
      return userWithoutPassword;
    }
    return null;
  },

  // Tasks
  getTasks: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filteredTasks = [...mockTasks];
    
    if (filters.level) {
      filteredTasks = filteredTasks.filter(task => task.level === filters.level);
    }
    
    if (filters.category) {
      filteredTasks = filteredTasks.filter(task => task.category === filters.category);
    }
    
    return filteredTasks;
  },

  getTaskById: async (taskId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return mockTasks.find(task => task.id === taskId);
  },

  submitTask: async (taskId, submission) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      success: true,
      score: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
      feedback: 'Great work! Your solution demonstrates good understanding of the concepts.'
    };
  },

  // Candidates (for companies)
  getCandidates: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    let filteredCandidates = [...mockCandidates];
    
    if (filters.role) {
      filteredCandidates = filteredCandidates.filter(candidate => 
        candidate.title.toLowerCase().includes(filters.role.toLowerCase())
      );
    }
    
    if (filters.experience) {
      filteredCandidates = filteredCandidates.filter(candidate => 
        candidate.experience === filters.experience
      );
    }
    
    return filteredCandidates;
  },

  getCandidateById: async (candidateId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return mockCandidates.find(candidate => candidate.id === candidateId);
  },

  // Resume
  generateResume: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) return null;
    
    return {
      id: Date.now(),
      userId,
      generatedAt: new Date().toISOString(),
      content: {
        personal: {
          name: user.name,
          title: 'Full Stack Developer',
          email: user.email
        },
        summary: 'Passionate developer with expertise in modern web technologies.',
        skills: ['JavaScript', 'React', 'Node.js', 'CSS', 'HTML'],
        projects: user.completedTasks || [],
        education: {
          degree: 'Bachelor of Science in Computer Science',
          school: 'University of Technology'
        }
      }
    };
  },

  // Analytics
  getUserStats: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const user = mockUsers.find(u => u.id === userId);
    if (!user) return null;
    
    return {
      progress: user.progress || 0,
      completedTasks: user.completedTasks?.length || 0,
      totalPoints: user.completedTasks?.reduce((sum, task) => sum + (task.score || 0), 0) || 0,
      streak: 7,
      lastActive: '2 hours ago'
    };
  }
};

// Export a default function for axios-like usage
export default api;
