
import React, { useState } from 'react';
import Header from './components/Header';
import AnalysisView from './components/AnalysisView';
import ExpertForm from './components/ExpertForm';
import { analyzePlantImage } from './services/geminiService';
import { AppState, ViewMode } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    image: null,
    analysis: null,
    loading: false,
    error: null,
    viewMode: 'landing'
  });

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setState(prev => ({ ...prev, loading: true, error: null, viewMode: 'ai-analysis' }));

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setState(prev => ({ ...prev, image: base64 }));
        
        try {
          const result = await analyzePlantImage(base64);
          setState(prev => ({ ...prev, analysis: result, loading: false }));
        } catch (err: any) {
          setState(prev => ({ ...prev, loading: false, error: err.message || "Failed to analyze image." }));
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: "Failed to load image." }));
    }
  };

  const resetToLanding = () => {
    setState({
      image: null,
      analysis: null,
      loading: false,
      error: null,
      viewMode: 'landing'
    });
  };

  const switchToExpert = () => {
    setState(prev => ({ ...prev, viewMode: 'expert-consult' }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12 max-w-4xl">
        {state.viewMode === 'landing' && (
          <div className="space-y-12 animate-in fade-in duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 brand-font">Secure Your Harvest</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Choose between instant AI diagnosis for quick field checks or deep-dive consultations with human agronomists.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {/* AI Option */}
              <label className="group cursor-pointer">
                <div className="h-full relative flex flex-col items-center justify-center p-8 border-4 border-dashed border-emerald-200 rounded-3xl bg-white hover:bg-emerald-50 transition-all duration-300 group-hover:border-emerald-400">
                  <div className="bg-emerald-100 p-5 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-900 mb-2 text-center">AI Instant Diagnosis</h3>
                  <p className="text-sm text-slate-600 text-center mb-6">Upload a photo for a 5-second health report and treatment plan.</p>
                  <span className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold group-hover:bg-emerald-700 transition">Analyze Photo</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} capture="environment" />
                </div>
              </label>

              {/* Expert Option */}
              <button onClick={switchToExpert} className="group cursor-pointer text-left">
                <div className="h-full relative flex flex-col items-center justify-center p-8 border-4 border-dashed border-blue-200 rounded-3xl bg-white hover:bg-blue-50 transition-all duration-300 group-hover:border-blue-400">
                  <div className="bg-blue-100 p-5 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-2 text-center">Consult Local Experts</h3>
                  <p className="text-sm text-slate-600 text-center mb-6">Connect with certified agronomists for a verified manual review.</p>
                  <span className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold group-hover:bg-blue-700 transition">Talk to Expert</span>
                </div>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { title: 'Farmer Friendly', desc: 'Simple interface designed for field use.', icon: '🚜' },
                { title: 'Global Reach', desc: 'Expert network spanning 40+ countries.', icon: '🌐' },
                { title: 'Full Treatment', desc: 'Detailed steps for recovery and prevention.', icon: '🧪' }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition text-center">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h4 className="font-bold text-emerald-900 mb-2">{feature.title}</h4>
                  <p className="text-sm text-slate-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {state.viewMode === 'expert-consult' && (
          <ExpertForm onBack={resetToLanding} />
        )}

        {state.viewMode === 'ai-analysis' && (
          <div className="space-y-8">
            {state.loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-8 animate-pulse">
                <div className="relative">
                   <div className="w-24 h-24 border-8 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                     </svg>
                   </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-emerald-900 brand-font">AI Analyzing Sample...</h3>
                  <p className="text-slate-500 mt-2">Correlating visual markers with global datasets</p>
                </div>
              </div>
            ) : state.error ? (
              <div className="bg-white rounded-3xl shadow-xl p-12 text-center space-y-6">
                <div className="bg-red-100 text-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                   </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Analysis Failed</h2>
                <p className="text-slate-600">{state.error}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <button onClick={resetToLanding} className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold">Try Again</button>
                  <button onClick={switchToExpert} className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold">Consult Expert</button>
                </div>
              </div>
            ) : state.analysis ? (
              <>
                <div className="flex justify-center mb-8">
                   <div className="relative inline-block group">
                     <img 
                        src={state.image!} 
                        alt="Analyzed Plant" 
                        className="w-48 h-48 object-cover rounded-3xl border-4 border-white shadow-xl group-hover:scale-105 transition duration-300" 
                      />
                      <div className="absolute -bottom-3 -right-3 bg-emerald-500 text-white p-2 rounded-xl shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                   </div>
                </div>
                <AnalysisView 
                  analysis={state.analysis} 
                  onReset={resetToLanding} 
                  onConsultExpert={switchToExpert}
                />
              </>
            ) : null}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="brand-font text-white text-2xl mb-4">AgroGuard AI</div>
          <p className="text-sm mb-8">Bridging the gap between technology and traditional farming wisdom.</p>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>&copy; 2024 AgroGuard Technologies. Supporting 1.5M+ farmers worldwide.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer transition">Expert Network</span>
              <span className="hover:text-white cursor-pointer transition">Privacy</span>
              <span className="hover:text-white cursor-pointer transition">Sustainability</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
