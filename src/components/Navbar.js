import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TruveraLogo from './TruveraLogo';

export default function Navbar() {
  const navigate = useNavigate();
  const { userRole, setUserRole } = useApp();

  if (!userRole) return null;

  return (
    <nav className="bg-navy-900 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-lg border-b border-navy-700">
      <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
        <TruveraLogo size={120} showTagline={false} />
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2 bg-navy-800 px-4 py-2 rounded-full border border-navy-700">
          <User className="w-4 h-4 text-trustblue-500" />
          <span className="text-sm font-medium capitalize">{userRole}</span>
        </div>
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center space-x-1 hover:text-trustblue-500 transition-colors"
          title="Profile Settings"
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Profile</span>
        </button>
        <button 
          onClick={() => { setUserRole(null); navigate('/'); }}
          className="flex items-center space-x-1 hover:text-trustblue-500 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Exit</span>
        </button>
      </div>
    </nav>
  );
}
