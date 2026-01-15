
import React, { useState } from 'react';
import { DATASETS } from '../constants';

const DatasetExplorer: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentDataset = DATASETS[selectedIdx];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Dataset Library</h2>
          <p className="text-slate-600 mt-2">Explore the data structure of Task 1 mandatory datasets.</p>
        </div>
        <div className="flex bg-slate-200 p-1 rounded-xl">
          {DATASETS.map((ds, idx) => (
            <button
              key={ds.name}
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                selectedIdx === idx ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {ds.name}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <i className="fas fa-info-circle text-2xl text-indigo-500"></i>
              <h3 className="text-2xl font-bold">Metadata & Structure</h3>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">{currentDataset.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <p className="text-xs font-bold text-emerald-600 uppercase mb-1 tracking-wider">Target Variable</p>
                <p className="text-slate-800 font-semibold">{currentDataset.targetVariable}</p>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-xs font-bold text-indigo-600 uppercase mb-1 tracking-wider">ML Type</p>
                <p className="text-slate-800 font-semibold">Supervised Learning</p>
              </div>
            </div>

            <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i className="fas fa-table text-indigo-500"></i>
              Sample Schema (First 4 Columns)
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold">
                  <tr>
                    <th className="px-4 py-3 border-b">Feature</th>
                    <th className="px-4 py-3 border-b">Data Type</th>
                    <th className="px-4 py-3 border-b">Sample Values</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentDataset.columns.map(col => (
                    <tr key={col.name} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4">
                        <span className="font-bold text-slate-800">{col.name}</span>
                        <p className="text-[10px] text-slate-500 mt-0.5">{col.description}</p>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                          col.type === 'Numerical' ? 'bg-blue-100 text-blue-700' :
                          col.type === 'Categorical' ? 'bg-purple-100 text-purple-700' :
                          col.type === 'Binary' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {col.type}
                        </span>
                      </td>
                      <td className="px-4 py-4 font-mono text-slate-600 text-[11px]">
                        {col.sampleValues.join(', ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-microscope text-emerald-400"></i>
              ML Readiness
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed italic">
              "{currentDataset.suitability}"
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <i className="fas fa-check text-xs"></i>
                </div>
                <span className="text-xs">Balanced Labels? <strong className="ml-1 text-slate-300 italic">Check df.value_counts()</strong></span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                  <i className="fas fa-exclamation-triangle text-xs"></i>
                </div>
                <span className="text-xs">Missing Values? <strong className="ml-1 text-slate-300 italic">Check df.isna().sum()</strong></span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              <i className="fas fa-download"></i>
            </div>
            <h3 className="font-bold text-slate-800">Quick Resource</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">Direct download from official sources</p>
            <a 
              href={currentDataset.name.includes('Titanic') ? "https://github.com/datasciencedojo/datasets/blob/master/titanic.csv" : "http://roycekimmons.com/tools/generated_data/exams"}
              target="_blank"
              className="inline-block w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors text-sm"
            >
              Get CSV File <i className="fas fa-external-link-alt ml-1"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetExplorer;
