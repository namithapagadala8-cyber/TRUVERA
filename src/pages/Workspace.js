import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, BookOpen, Code, Play, CheckCircle, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Workspace() {
  const navigate = useNavigate();
  const { activeTask } = useApp();
  const [code, setCode] = useState(`function TaskList() {\n  return (\n    <div className="p-4">\n      <h1 className="text-2xl">My Board</h1>\n      {/* Start coding here... */}\n    </div>\n  );\n}`);
  const [activeTab, setActiveTab] = useState('notes');

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-100 flex p-4 space-x-4 overflow-hidden">
      {/* Left Pane: Documentation */}
      <div className="w-5/12 bg-white rounded-3xl overflow-hidden flex flex-col shadow-sm">
        <div className="flex bg-slate-50 border-b">
          <button 
            onClick={() => setActiveTab('notes')}
            className={`flex-1 py-4 flex items-center justify-center font-bold space-x-2 border-b-2 transition-colors ${activeTab === 'notes' ? 'border-trustblue-600 text-trustblue-600' : 'border-transparent text-slate-400'}`}
          >
            <BookOpen className="w-5 h-5" /> <span>Notes & Req</span>
          </button>
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-4 flex items-center justify-center font-bold space-x-2 border-b-2 transition-colors ${activeTab === 'overview' ? 'border-trustblue-600 text-trustblue-600' : 'border-transparent text-slate-400'}`}
          >
            <Terminal className="w-5 h-5" /> <span>Overview</span>
          </button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          {activeTab === 'notes' ? (
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-navy-900">{activeTask.title}</h2>
              <div className="bg-navy-900 text-white p-6 rounded-2xl">
                <h3 className="font-bold underline mb-2 tracking-widest text-xs uppercase opacity-60">Mission Briefing</h3>
                <p>{activeTask.notes}</p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-navy-900">Task Requirements:</h4>
                <ul className="space-y-3">
                  {activeTask.requirements.map((req, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-navy-900">Overview</h2>
              <p className="text-slate-600 leading-relaxed">{activeTask.overview}</p>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Difficulty:</span>
                  <span className="text-trustblue-600">{activeTask.difficulty}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-bold">Framework:</span>
                  <span className="text-trustblue-600">{activeTask.type}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Pane: Code Editor */}
      <div className="w-7/12 flex flex-col space-y-4">
        <div className="flex-1 bg-navy-900 rounded-3xl overflow-hidden flex flex-col border border-navy-700">
          <div className="bg-navy-800 px-6 py-3 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Code className="text-trustblue-500 w-5 h-5" />
              <span className="text-slate-300 font-mono text-sm underline decoration-trustblue-500">App.jsx</span>
            </div>
            <div className="flex space-x-3">
               <button className="text-slate-400 hover:text-white"><Save className="w-5 h-5"/></button>
            </div>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 bg-transparent text-white p-8 font-mono focus:outline-none resize-none"
            spellCheck="false"
          />
          <div className="p-4 bg-navy-800 flex justify-end">
            <button 
              onClick={() => navigate('/resume-builder')}
              className="bg-trustblue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center hover:bg-trustblue-700 transition-all"
            >
              <Play className="w-4 h-4 mr-2" /> Run & Preview Results
            </button>
          </div>
        </div>
        
        <div className="h-1/4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative">
           <span className="absolute top-4 right-4 text-[10px] font-bold uppercase text-slate-300 px-2 py-1 border border-slate-200 rounded leading-none">Terminal Output</span>
           <div className="font-mono text-sm text-slate-800">
             <span className="text-green-600 font-bold">$</span> npm run build:success<br/>
             <span className="text-slate-400">&gt; Compiled successfully!</span><br/>
             <span className="text-slate-400">&gt; Waiting for user interaction...</span>
           </div>
        </div>
      </div>
    </div>
  );
}
