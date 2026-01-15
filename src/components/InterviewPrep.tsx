
import React, { useState } from 'react';
import { INTERVIEW_QUESTIONS } from '../constants';

const InterviewPrep: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const toggleReveal = (id: number) => {
    setRevealedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <header className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-800">Interview Drill</h2>
        <p className="text-slate-600 mt-2">Common questions related to Task 1 fundamentals.</p>
      </header>

      <div className="space-y-6">
        {INTERVIEW_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <span className="text-4xl font-black text-slate-100 shrink-0">0{idx + 1}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 mb-4">{q.question}</h3>
                  <div className={`transition-all duration-300 overflow-hidden ${revealedIds.includes(q.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                      <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Ideal Answer:</p>
                      <p className="text-slate-700 leading-relaxed text-sm">{q.idealAnswer}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggleReveal(q.id)}
                    className="mt-4 text-indigo-600 font-bold text-sm hover:underline flex items-center gap-2"
                  >
                    {revealedIds.includes(q.id) ? 'Hide Answer' : 'Show Answer'}
                    <i className={`fas fa-chevron-${revealedIds.includes(q.id) ? 'up' : 'down'} text-[10px]`}></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-slate-900 rounded-3xl p-10 text-white relative overflow-hidden text-center">
        <i className="fas fa-quote-left absolute top-8 left-8 text-white/5 text-9xl"></i>
        <h3 className="text-2xl font-bold mb-4">Why do they ask these?</h3>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto italic">
          "Interviewers want to see if you actually understand 'why' you use Pandas commands, not just that you can memorize syntax."
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <div className="px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-400/30 text-xs">Critical Thinking</div>
          <div className="px-4 py-2 bg-emerald-500/20 rounded-full border border-emerald-400/30 text-xs">Core Fundamentals</div>
          <div className="px-4 py-2 bg-amber-500/20 rounded-full border border-amber-400/30 text-xs">Real-world Insight</div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;
