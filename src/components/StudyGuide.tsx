
import React, { useState } from 'react';
import { TaskStep } from '../types';
import { askMentor } from '../services/geminiService';

interface StudyGuideProps {
  steps: TaskStep[];
}

const StudyGuide: React.FC<StudyGuideProps> = ({ steps }) => {
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAsking, setIsAsking] = useState(false);

  const handleAskMentor = async () => {
    if (!aiQuestion.trim()) return;
    setIsAsking(true);
    const response = await askMentor(aiQuestion);
    setAiResponse(response);
    setIsAsking(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <header>
          <h2 className="text-3xl font-bold text-slate-800">Mastering the Basics</h2>
          <p className="text-slate-600 mt-2">Follow these technical steps to complete your internship tasks.</p>
        </header>

        {steps.map((step, index) => (
          <div key={step.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold text-slate-800">{step.title}</h3>
              </div>
              <p className="text-slate-600 mb-6">{step.description}</p>
              
              <div className="relative group">
                <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => navigator.clipboard.writeText(step.codeSnippet)}
                    className="bg-indigo-500 text-white p-2 rounded-lg hover:bg-indigo-600 shadow-md"
                    title="Copy Code"
                  >
                    <i className="fas fa-copy"></i>
                  </button>
                </div>
                <pre className="bg-slate-900 p-6 rounded-xl overflow-x-auto text-indigo-300 text-sm">
                  <code>{step.codeSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6 sticky top-8 h-fit">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-robot text-indigo-500"></i>
            Ask AI Mentor
          </h3>
          <p className="text-sm text-slate-500 mb-4">Stuck on a concept? Ask for a technical explanation.</p>
          <div className="space-y-3">
            <textarea
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder="Ex: What is the difference between ordinal and nominal data?"
              className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none text-sm"
            />
            <button 
              onClick={handleAskMentor}
              disabled={isAsking}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all shadow-md ${
                isAsking ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isAsking ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="fas fa-spinner animate-spin"></i> Thinking...
                </span>
              ) : 'Ask Mentor'}
            </button>
          </div>

          {aiResponse && (
            <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100 animate-fade-in">
              <p className="text-xs font-bold text-indigo-600 uppercase mb-2 tracking-wide">Mentor Response:</p>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {aiResponse}
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl text-white">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-terminal text-emerald-400"></i>
            Quick Tools
          </h3>
          <div className="space-y-2 text-xs font-medium">
            <div className="flex justify-between items-center p-2 rounded hover:bg-slate-800 transition-colors">
              <span>Google Colab</span>
              <a href="https://colab.research.google.com" target="_blank" className="text-indigo-400">Launch <i className="fas fa-external-link-alt ml-1"></i></a>
            </div>
            <div className="flex justify-between items-center p-2 rounded hover:bg-slate-800 transition-colors">
              <span>Kaggle Notebooks</span>
              <a href="https://www.kaggle.com/code" target="_blank" className="text-indigo-400">Launch <i className="fas fa-external-link-alt ml-1"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyGuide;
