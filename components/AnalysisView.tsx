
import React from 'react';
import { PlantAnalysis } from '../types';

interface AnalysisViewProps {
  analysis: PlantAnalysis;
  onReset: () => void;
  onConsultExpert: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ analysis, onReset, onConsultExpert }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'healthy': return 'bg-green-100 text-green-800 border-green-200';
      case 'stressed': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'diseased': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-emerald-50 px-8 py-6 border-b border-emerald-100 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-emerald-900 brand-font">{analysis.plantName}</h2>
          <span className={`mt-2 inline-block px-3 py-1 rounded-full text-sm font-bold border ${getStatusColor(analysis.healthStatus)}`}>
            {analysis.healthStatus.toUpperCase()}
          </span>
        </div>
        <button 
          onClick={onReset}
          className="text-emerald-600 hover:text-emerald-800 text-sm font-semibold flex items-center gap-1 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          New Analysis
        </button>
      </div>

      <div className="p-8 space-y-8">
        {/* Diagnosis & Confidence */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-1 bg-emerald-500 rounded-full"></div>
            <h3 className="text-xl font-bold text-slate-800">Field Diagnosis</h3>
          </div>
          <p className="text-slate-600 text-lg leading-relaxed">{analysis.diagnosis}</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            AI Confidence: {(analysis.confidenceScore * 100).toFixed(1)}%
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cures/Actions */}
          <section className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
            <h4 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.628.288a11 11 0 01-5.021-.133" />
              </svg>
              Recommended Actions
            </h4>
            <div className="space-y-4">
              {analysis.cures.map((cure, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-emerald-50">
                  <h5 className="font-bold text-emerald-700">{cure.action}</h5>
                  <p className="text-sm text-slate-600 mt-1">{cure.details}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Precautions */}
          <section className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
            <h4 className="text-lg font-bold text-orange-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Crucial Precautions
            </h4>
            <ul className="space-y-3">
              {analysis.precautions.map((precaution, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="flex-shrink-0 w-6 h-6 bg-orange-200 text-orange-800 rounded-full flex items-center justify-center text-xs font-bold">{idx + 1}</span>
                  <span className="text-sm">{precaution}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Expert Note */}
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
          <div className="flex-shrink-0">
             <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold">A</div>
          </div>
          <div>
            <h4 className="font-bold text-blue-900 uppercase text-xs tracking-widest mb-1">AgroGuard AI Advice</h4>
            <p className="text-blue-800 italic leading-relaxed">{analysis.expertNote}</p>
          </div>
        </div>

        {/* New: Second Opinion CTA */}
        <div className="mt-12 pt-8 border-t border-slate-100 text-center">
           <h4 className="text-slate-800 font-bold mb-2">Unsure about these results?</h4>
           <p className="text-slate-500 text-sm mb-6">Connect with a certified agronomist for a manual review of your field samples.</p>
           <button 
             onClick={onConsultExpert}
             className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition flex items-center gap-2 mx-auto"
           >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
               <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
             </svg>
             Talk to an Expert instead
           </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;
