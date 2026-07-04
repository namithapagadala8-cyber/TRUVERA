import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, CheckCircle, ChevronLeft } from 'lucide-react';

export default function Roadmap() {
  const navigate = useNavigate();
  
  const modules = [
    { title: "HTML & CSS Foundation", duration: "4h 20m", lessons: 12, completed: true },
    { title: "JavaScript ES6 Essentials", duration: "6h 45m", lessons: 18, completed: true },
    { title: "React Components & Hooks", duration: "8h 15m", lessons: 24, completed: false },
    { title: "State Management & Context", duration: "5h 10m", lessons: 15, completed: false },
    { title: "Backend with Node & Express", duration: "10h 00m", lessons: 30, completed: false }
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <button 
        onClick={() => navigate('/student-career-path')}
        className="flex items-center text-slate-500 mb-6 hover:text-navy-900"
      >
        <ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard
      </button>

      <div className="bg-navy-900 text-white p-12 rounded-3xl mb-12 shadow-2xl">
        <h1 className="text-5xl font-black mb-6">Full Stack Zero-to-Hero</h1>
        <p className="text-slate-400 text-xl max-w-3xl mb-8">
          Follow this proven path to becoming a production-competent software engineer. 
          Each module includes theory, implementation, and a final real-world challenge.
        </p>
        <div className="flex space-x-4">
          <div className="flex items-center bg-trustblue-600 px-6 py-3 rounded-full font-bold">
            <Play className="w-5 h-5 mr-2 fill-current" /> Continue Module 3
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {modules.map((m, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl flex items-center justify-between border border-slate-200 group hover:border-trustblue-500 transition-colors">
            <div className="flex items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-6 ${m.completed ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                {m.completed ? <CheckCircle /> : i + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-navy-900">{m.title}</h3>
                <p className="text-slate-500 text-sm">{m.lessons} Lessons • {m.duration}</p>
              </div>
            </div>
            {!m.completed && (
              <button 
                onClick={() => navigate('/workspace')}
                className="bg-navy-900 text-white px-6 py-2 rounded-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Go to Mission
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
