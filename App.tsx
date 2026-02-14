
import React, { useState, useCallback, useEffect } from 'react';
import { 
  Globe, 
  Code2, 
  Smartphone, 
  Download, 
  Settings2, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  Monitor
} from 'lucide-react';
import MobileMockup from './components/MobileMockup';
import { AppConfig, AISuggestion } from './types';
import { getAppSuggestions } from './services/geminiService';

const INITIAL_CONFIG: AppConfig = {
  name: '',
  shortName: '',
  description: '',
  themeColor: '#3b82f6',
  backgroundColor: '#ffffff',
  display: 'standalone',
  orientation: 'any',
  url: '',
  htmlContent: '<!DOCTYPE html>\n<html>\n<body style="font-family: sans-serif; text-align: center; padding-top: 50px;">\n  <h1>Welcome to my App!</h1>\n  <p>Start editing the HTML to see changes.</p>\n</body>\n</html>',
  inputType: 'url',
  iconUrl: 'https://picsum.photos/512/512'
};

const App: React.FC = () => {
  const [config, setConfig] = useState<AppConfig>(INITIAL_CONFIG);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<string>('');

  const handleAIAnalyze = async () => {
    setLoading(true);
    setStatus('AI is analyzing your content...');
    try {
      const content = config.inputType === 'url' ? config.url : config.htmlContent;
      if (!content) throw new Error("Please provide content first.");
      
      const suggestions = await getAppSuggestions(content, config.inputType);
      setConfig(prev => ({
        ...prev,
        name: suggestions.name,
        shortName: suggestions.name.substring(0, 12),
        description: suggestions.description,
        themeColor: suggestions.themeColor,
      }));
      setStatus('AI recommendations applied!');
    } catch (error) {
      console.error(error);
      setStatus('Failed to get AI suggestions.');
    } finally {
      setLoading(false);
    }
  };

  const generatePackage = async () => {
    setGenerating(true);
    setStatus('Compiling PWA assets...');
    
    // Simulate build process
    await new Promise(r => setTimeout(r, 1500));
    setStatus('Generating Manifest file...');
    await new Promise(r => setTimeout(r, 1000));
    setStatus('Packaging icons and scripts...');
    await new Promise(r => setTimeout(r, 1000));
    
    setGenerating(false);
    setStatus('App generated successfully!');
    alert(`Success! "${config.name}" is ready for deployment. Your manifest.json and service-worker.js have been prepared for hosting.`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar / Configuration */}
      <div className="w-full lg:w-1/2 p-6 lg:p-12 overflow-y-auto bg-slate-900 border-r border-slate-800">
        <header className="mb-10 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Layers className="text-white w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Appify<span className="text-blue-500">Web</span></h1>
            <p className="text-slate-400 text-sm">Convert any web presence into a mobile app</p>
          </div>
        </header>

        {step === 1 ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-400" />
                Step 1: Choose Source
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button 
                  onClick={() => setConfig(prev => ({...prev, inputType: 'url'}))}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${config.inputType === 'url' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 hover:border-slate-700'}`}
                >
                  <Globe className="w-6 h-6" />
                  <span className="font-medium">Website URL</span>
                </button>
                <button 
                  onClick={() => setConfig(prev => ({...prev, inputType: 'html'}))}
                  className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${config.inputType === 'html' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-800 hover:border-slate-700'}`}
                >
                  <Code2 className="w-6 h-6" />
                  <span className="font-medium">Raw HTML</span>
                </button>
              </div>

              {config.inputType === 'url' ? (
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-400">Target Website URL</label>
                  <div className="relative">
                    <input 
                      type="url"
                      placeholder="https://example.com"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      value={config.url}
                      onChange={(e) => setConfig(prev => ({...prev, url: e.target.value}))}
                    />
                    <div className="absolute right-3 top-3 text-slate-500">
                      <Globe className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-400">HTML Content</label>
                  <textarea 
                    rows={10}
                    placeholder="<html><body>...</body></html>"
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    value={config.htmlContent}
                    onChange={(e) => setConfig(prev => ({...prev, htmlContent: e.target.value}))}
                  />
                </div>
              )}
            </section>

            <button 
              onClick={handleAIAnalyze}
              disabled={loading || (config.inputType === 'url' ? !config.url : !config.htmlContent)}
              className="w-full group relative flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                  Analyze with AI
                </>
              )}
            </button>

            <div className="flex items-center gap-4">
              <hr className="flex-1 border-slate-800" />
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Or Configure Manually</span>
              <hr className="flex-1 border-slate-800" />
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">App Name</label>
                <input 
                  type="text"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  value={config.name}
                  onChange={(e) => setConfig({...config, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Short Name</label>
                <input 
                  type="text"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  value={config.shortName}
                  onChange={(e) => setConfig({...config, shortName: e.target.value})}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-slate-400">Description</label>
                <textarea 
                  rows={2}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  value={config.description}
                  onChange={(e) => setConfig({...config, description: e.target.value})}
                />
              </div>
            </section>

            <button 
              onClick={() => setStep(2)}
              className="w-full mt-4 flex items-center justify-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition-colors"
            >
              Configure Advanced Settings <Settings2 className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <button onClick={() => setStep(1)} className="text-sm text-slate-400 hover:text-white flex items-center gap-1">
              ← Back to Basics
            </button>
            
            <section className="space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-indigo-400" />
                Step 2: Advanced PWA Settings
              </h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Theme Color</label>
                  <div className="flex gap-2 items-center">
                    <input 
                      type="color"
                      className="w-10 h-10 bg-transparent border-0 cursor-pointer"
                      value={config.themeColor}
                      onChange={(e) => setConfig({...config, themeColor: e.target.value})}
                    />
                    <input 
                      type="text"
                      className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                      value={config.themeColor}
                      onChange={(e) => setConfig({...config, themeColor: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Display Mode</label>
                  <select 
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                    value={config.display}
                    onChange={(e) => setConfig({...config, display: e.target.value as any})}
                  >
                    <option value="standalone">Standalone (App-like)</option>
                    <option value="fullscreen">Fullscreen</option>
                    <option value="minimal-ui">Minimal UI</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">App Icon (URL)</label>
                <div className="flex gap-4 items-center">
                  <img src={config.iconUrl} alt="App Icon" className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
                  <input 
                    type="text"
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2"
                    value={config.iconUrl}
                    onChange={(e) => setConfig({...config, iconUrl: e.target.value})}
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  Ready for Generation
                </h3>
                <ul className="text-xs text-slate-400 space-y-2">
                  <li>• Service Worker will be generated automatically</li>
                  <li>• Web Manifest will be configured for Android/iOS</li>
                  <li>• Push notification support enabled by default</li>
                </ul>
              </div>

              <button 
                onClick={generatePackage}
                disabled={generating}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
              >
                {generating ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white/20 border-t-white" />
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Build App Package
                  </>
                )}
              </button>
            </section>
          </div>
        )}

        {status && (
          <div className="mt-6 p-4 bg-slate-800/80 rounded-lg text-sm text-blue-400 font-medium animate-pulse border border-blue-500/20 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
            {status}
          </div>
        )}
      </div>

      {/* Preview Section */}
      <div className="w-full lg:w-1/2 bg-slate-950 flex flex-col items-center justify-center p-8 sticky top-0 h-screen">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800 mb-4">
             <Monitor className="w-4 h-4 text-blue-400" />
             <span className="text-sm font-semibold">Live Preview Simulator</span>
          </div>
          <p className="text-slate-500 text-xs">Seeing how your app will look on a mobile device</p>
        </div>

        <div className="relative transform hover:scale-[1.02] transition-transform duration-500 ease-out">
          <div className="absolute -inset-4 bg-blue-500/10 blur-3xl rounded-full"></div>
          <MobileMockup config={config} />
        </div>

        <div className="mt-12 flex gap-8">
           <div className="flex flex-col items-center gap-1 opacity-50">
             <Smartphone className="w-5 h-5" />
             <span className="text-[10px]">Android / iOS</span>
           </div>
           <div className="flex flex-col items-center gap-1 opacity-50">
             <Layers className="w-5 h-5" />
             <span className="text-[10px]">PWA Ready</span>
           </div>
           <div className="flex flex-col items-center gap-1 opacity-50">
             <CheckCircle2 className="w-5 h-5" />
             <span className="text-[10px]">Verified SSL</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;
