import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { AppProvider } from './context/AppContext';
import './index.css';

// Import all pages
import Landing from './pages/Landing';
import OnboardingPage from './pages/OnboardingPage';
import LoginPage from './pages/LoginPage';
import StudentCareerPath from './pages/StudentCareerPath';
import CodeFromScratch from './pages/CodeFromScratch';
import MissionsAndTasks from './pages/MissionsAndTasks';
import CodeWorkspace from './pages/CodeWorkspace';
import ResumeBuilderFixed from './pages/ResumeBuilderFixed';
import CompanyDashboard from './pages/CompanyDashboard';
import CompanyCandidateDetails from './pages/CompanyCandidateDetails';
import NonCodingCareer from './pages/NonCodingCareer';
import Profile from './pages/Profile';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <AppProvider>
      <Router>
        <div
          className={`min-h-screen bg-gradient-to-br from-background via-white to-section app-shell ${
            theme === 'dark' ? 'theme-dark' : 'theme-light'
          }`}
        >
          <button
            onClick={toggleTheme}
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-full shadow-lg hover:bg-primary-dark transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="text-sm font-semibold">
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/student-career-path" element={<StudentCareerPath />} />
            <Route path="/code-from-scratch" element={<CodeFromScratch />} />
            <Route path="/missions-and-tasks" element={<MissionsAndTasks />} />
            <Route path="/code-workspace" element={<CodeWorkspace />} />
            <Route path="/resume-builder" element={<ResumeBuilderFixed />} />
            <Route path="/company-dashboard" element={<CompanyDashboard />} />
            <Route path="/company-candidate-details" element={<CompanyCandidateDetails />} />
            <Route path="/non-coding-career" element={<NonCodingCareer />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
