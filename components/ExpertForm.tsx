
import React, { useState } from 'react';

interface ExpertFormProps {
  onBack: () => void;
}

const ExpertForm: React.FC<ExpertFormProps> = ({ onBack }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-12 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="mx-auto w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-emerald-900 brand-font">Request Submitted!</h2>
        <p className="text-slate-600 max-w-md mx-auto">
          An agronomist from your region has been assigned. You will receive a notification via SMS/Email within 4-6 hours.
        </p>
        <button 
          onClick={onBack}
          className="mt-8 px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="bg-blue-600 p-8 text-white">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-100 hover:text-white transition mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Options
        </button>
        <h2 className="text-3xl font-bold brand-font">Consult Global Experts</h2>
        <p className="text-blue-100 mt-2">Get a verified diagnosis from certified plant pathologists.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Crop Type</label>
            <input required type="text" placeholder="e.g. Tomato, Wheat, Maize" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Location</label>
            <input required type="text" placeholder="Your Region/Country" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" />
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">Issue Description</label>
          <textarea required rows={4} placeholder="Describe the symptoms, soil condition, or any recent changes..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"></textarea>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <h4 className="text-sm font-bold text-slate-700 mb-4">Upload Field Photos (Max 3)</h4>
          <div className="grid grid-cols-3 gap-4">
             {[1, 2, 3].map(i => (
               <div key={i} className="aspect-square bg-white border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center cursor-pointer hover:border-blue-400 transition group">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
               </div>
             ))}
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
        >
          Submit Request to Expert
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
        
        <p className="text-center text-xs text-slate-400">
          Consultation fees may apply based on your region's local agricultural service provider.
        </p>
      </form>
    </div>
  );
};

export default ExpertForm;
