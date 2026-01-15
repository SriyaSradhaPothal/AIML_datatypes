
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudyGuide from './components/StudyGuide';
import DatasetExplorer from './components/DatasetExplorer';
import InterviewPrep from './components/InterviewPrep';
import ReportBuilder from './components/ReportBuilder';
import { View, TaskStep } from './types';
import { INITIAL_STEPS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [steps, setSteps] = useState<TaskStep[]>(() => {
    const saved = localStorage.getItem('task1-progress');
    return saved ? JSON.parse(saved) : INITIAL_STEPS;
  });

  useEffect(() => {
    localStorage.setItem('task1-progress', JSON.stringify(steps));
  }, [steps]);

  const toggleStep = (id: string) => {
    setSteps(prev => prev.map(s => 
      s.id === id ? { ...s, isCompleted: !s.isCompleted } : s
    ));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard steps={steps} toggleStep={toggleStep} setView={setCurrentView} />;
      case 'guide': return <StudyGuide steps={steps} />;
      case 'datasets': return <DatasetExplorer />;
      case 'interview': return <InterviewPrep />;
      case 'report': return <ReportBuilder />;
      default: return <Dashboard steps={steps} toggleStep={toggleStep} setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumbs / Top Bar */}
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-6 uppercase tracking-widest">
            <i className="fas fa-folder-open"></i>
            <span>Workspace</span>
            <i className="fas fa-chevron-right text-[8px]"></i>
            <span className="text-indigo-600">{currentView}</span>
          </div>
          
          {renderView()}
        </div>

        {/* Floating Help Trigger */}
        <button 
          className="fixed bottom-8 right-8 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center text-xl hover:scale-110 active:scale-95 transition-all group z-50"
          onClick={() => {
            if (currentView !== 'guide') setCurrentView('guide');
            const element = document.querySelector('textarea');
            if (element) element.focus();
          }}
        >
          <i className="fas fa-headset"></i>
          <span className="absolute right-16 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Need Help? Ask AI
          </span>
        </button>
      </main>
    </div>
  );
};

export default App;
