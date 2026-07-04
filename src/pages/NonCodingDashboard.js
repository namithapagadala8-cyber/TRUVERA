import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Briefcase, FileText, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function NonCodingDashboard() {
  const navigate = useNavigate();
  const { progress } = useApp();

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-navy-900">Career: Product & Design</h1>
          <p className="text-slate-500 text-lg mt-2">Solving industry workflows and strategy problems.</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-trustblue-600">{progress}%</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Status</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-10 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 scale-150 opacity-5 text-navy-900">
               <Briefcase size={100} />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Launch Strategy Mission</h3>
            <p className="text-slate-600 mb-8 max-w-lg leading-relaxed">
              Design a GTM strategy for a decentralized education platform. Focus on acquisition loops and retention metrics.
            </p>
            <button 
              onClick={() => navigate('/workspace')}
              className="bg-navy-900 text-white px-8 py-4 rounded-2xl font-black flex items-center space-x-3 hover:bg-trustblue-700 transition-all"
            >
              <span>ENTER STRATEGY WORKSPACE</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200">
              <Layout className="text-trustblue-600 mb-4" />
              <h4 className="font-bold text-navy-900">Wireframe Prototype</h4>
              <p className="text-xs text-slate-400 mt-2">Due in 2 days</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200">
              <FileText className="text-trustblue-600 mb-4" />
              <h4 className="font-bold text-navy-900">Market Research</h4>
              <p className="text-xs text-green-600 font-bold mt-2">Verified</p>
            </div>
          </div>
        </div>

        <div className="bg-navy-900 rounded-[40px] p-8 text-white h-full">
          <h3 className="text-xl font-bold mb-8">Activity Pulse</h3>
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-green-500/20 p-2 rounded-lg mr-4"><CheckCircle className="text-green-500" /></div>
              <div>
                <p className="font-bold">Module 1 Complete</p>
                <p className="text-xs text-slate-400">Project Discovery & Definition</p>
              </div>
            </div>
            <div className="flex items-start opacity-50">
              <div className="bg-slate-700 p-2 rounded-lg mr-4"><Clock className="text-slate-300" /></div>
              <div>
                <p className="font-bold">UX Audit Pending</p>
                <p className="text-xs text-slate-400">Reviewing peer submissions</p>
              </div>
            </div>
            <div className="pt-10 border-t border-slate-800">
               <div className="text-sm font-bold text-slate-500 mb-2 uppercase tracking-widest">Last Active</div>
               <div className="text-xl font-black">Yesterday, 18:22</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
