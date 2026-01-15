
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-line' },
    { id: 'guide', label: 'Study Guide', icon: 'fa-book' },
    { id: 'datasets', label: 'Dataset Explorer', icon: 'fa-database' },
    { id: 'interview', label: 'Interview Prep', icon: 'fa-comments' },
    { id: 'report', label: 'Report Builder', icon: 'fa-file-export' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <i className="fas fa-microchip text-indigo-400"></i>
          <span>InternLab AI</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Task 1 Mastery</p>
      </div>
      
      <nav className="flex-1 mt-6 px-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all ${
              currentView === item.id 
                ? 'bg-indigo-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 bg-slate-800 m-4 rounded-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-semibold text-slate-300">AI MENTOR ONLINE</span>
        </div>
        <p className="text-[10px] text-slate-500 italic">"Ready to help with your data analysis questions."</p>
      </div>
    </div>
  );
};

export default Sidebar;
