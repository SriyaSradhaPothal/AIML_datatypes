
import React from 'react';
import { TaskStep } from '../types';

interface DashboardProps {
  steps: TaskStep[];
  toggleStep: (id: string) => void;
  setView: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ steps, toggleStep, setView }) => {
  const completedCount = steps.filter(s => s.isCompleted).length;
  const progress = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Welcome, Intern!</h2>
        <p className="text-slate-600 mt-2">You're working on Task 1: Understanding Dataset & Data Types.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-indigo-100 text-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
            <i className="fas fa-tasks"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Task Progress</p>
            <h3 className="text-2xl font-bold">{progress}%</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-emerald-100 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
            <i className="fas fa-check-circle"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Completed</p>
            <h3 className="text-2xl font-bold">{completedCount} / {steps.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-amber-100 text-amber-600 w-12 h-12 rounded-xl flex items-center justify-center text-xl">
            <i className="fas fa-hourglass-half"></i>
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Time Left</p>
            <h3 className="text-2xl font-bold">Today 10 PM</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-4 flex items-center justify-between">
            <span>Milestone Tracker</span>
            <button 
              onClick={() => setView('guide')} 
              className="text-indigo-600 text-sm font-semibold hover:underline"
            >
              View Detailed Guide →
            </button>
          </h3>
          <div className="space-y-4">
            {steps.map(step => (
              <div 
                key={step.id} 
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-4 ${
                  step.isCompleted ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-200 hover:border-indigo-300'
                }`}
                onClick={() => toggleStep(step.id)}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                  step.isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-300'
                }`}>
                  {step.isCompleted && <i className="fas fa-check text-[10px]"></i>}
                </div>
                <div className="flex-1">
                  <h4 className={`font-semibold ${step.isCompleted ? 'text-emerald-900 line-through opacity-70' : 'text-slate-800'}`}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <i className="fas fa-lightbulb absolute -right-4 -bottom-4 text-white/10 text-9xl"></i>
            <h3 className="text-xl font-bold mb-2">Pro Tip: Data Understanding</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-4">
              "Never trust a dataset until you've checked its <code>df.info()</code>. Null values are silent model killers. Identifying data types early saves hours of debugging later!"
            </p>
            <div className="flex gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider">Categorical</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider">Numerical</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider">Ordinal</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-4">Task Deliverables</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fas fa-file-code text-orange-500"></i>
                Jupyter Notebook (.ipynb)
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fas fa-file-alt text-blue-500"></i>
                Dataset Analysis Report (1 Page)
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <i className="fab fa-github text-slate-900"></i>
                GitHub Repository Link
              </li>
            </ul>
            <button 
              onClick={() => setView('report')}
              className="w-full mt-6 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
            >
              Start Final Submission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
