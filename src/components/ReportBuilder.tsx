
import React, { useState } from 'react';
import { generateReportSummary } from '../services/geminiService';

const ReportBuilder: React.FC = () => {
  const [observations, setObservations] = useState('');
  const [summary, setSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!observations.trim()) return;
    setIsGenerating(true);
    const result = await generateReportSummary(observations);
    setSummary(result);
    setIsGenerating(false);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([summary], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "Task1_Analysis_Report.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-slate-800">Report Builder</h2>
        <p className="text-slate-600 mt-2">Use AI to polish your raw observations into a professional summary.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-4">Your Observations</h3>
          <p className="text-sm text-slate-500 mb-6">Type your findings about missing values, imbalance, or ML suitability here.</p>
          <textarea
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            placeholder="Ex: Titanic dataset has 177 missing age values. Target is Survived. Suitable for classification but needs scaling for Age/Fare."
            className="w-full h-64 p-5 rounded-2xl bg-slate-50 border border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm leading-relaxed"
          />
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !observations.trim()}
            className={`w-full mt-6 py-4 rounded-2xl font-bold text-white shadow-lg transition-all ${
              isGenerating ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center justify-center gap-2">
                <i className="fas fa-sparkles animate-pulse"></i> Generating Professional Report...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <i className="fas fa-magic"></i> Generate Professional Summary
              </span>
            )}
          </button>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Generated Summary</h3>
            {summary && (
              <button 
                onClick={handleDownload}
                className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1"
              >
                <i className="fas fa-download"></i> Download
              </button>
            )}
          </div>
          
          <div className="flex-1 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-6 overflow-y-auto max-h-[400px]">
            {summary ? (
              <div className="prose prose-slate text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
                {summary}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                <i className="fas fa-file-signature text-5xl opacity-20"></i>
                <p className="text-center font-medium">Add observations and click generate to see your summary here.</p>
              </div>
            )}
          </div>

          <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3">
            <i className="fas fa-exclamation-circle text-amber-500 mt-1"></i>
            <p className="text-xs text-amber-700 leading-relaxed">
              <strong>Remember:</strong> This is a summary generator. Ensure you include the "Final Outcome" mentioned in the task description: 
              <em> "Intern understands data structure, types, and ML readiness of datasets."</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportBuilder;
