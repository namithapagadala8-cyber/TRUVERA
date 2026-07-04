import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Rocket, Target, Briefcase } from 'lucide-react';
import TruveraLogo from '../components/TruveraLogo';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section text-text-primary flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-4xl space-y-8">
        <div className="flex justify-center mb-4">
          <div className="bg-white p-6 rounded-3xl border border-section shadow-xl">
            <TruveraLogo size={220} />
          </div>
        </div>
        
        <h1 className="text-6xl font-black mb-4">
          Welcome to <span className="text-primary">Truvera</span>
        </h1>
        
        <p className="text-xl text-text-secondary font-light leading-relaxed max-w-2xl mx-auto">
          Bridge the gap between learning and employment. We verify your skills through 
          real-world production tasks, turning your effort into a verified AI-generated portfolio.
        </p>

        <div className="grid md:grid-cols-3 gap-8 py-12">
          <div className="bg-white/70 p-6 rounded-2xl border border-section shadow-lg">
            <Rocket className="w-10 h-10 text-primary mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Build Proof</h3>
            <p className="text-sm text-text-secondary">Solve actual industry problems and get verified credit.</p>
          </div>
          <div className="bg-white/70 p-6 rounded-2xl border border-section shadow-lg">
            <Target className="w-10 h-10 text-green-600 mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Focused Tracks</h3>
            <p className="text-sm text-text-secondary">Zero-to-Hero roadmaps tailored for high-demand roles.</p>
          </div>
          <div className="bg-white/70 p-6 rounded-2xl border border-section shadow-lg">
            <Briefcase className="w-10 h-10 text-purple-600 mb-4 mx-auto" />
            <h3 className="text-lg font-bold mb-2">Direct Placement</h3>
            <p className="text-sm text-text-secondary">Companies hire based on your performance, not just CVs.</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/onboarding')}
          className="bg-primary hover:bg-primary-dark text-white text-xl font-bold py-4 px-12 rounded-full transition-all hover:scale-105 shadow-lg"
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
}
