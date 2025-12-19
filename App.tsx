import React, { useState } from 'react';
import Poster from './components/Poster';
import AssetGenerator from './components/AssetGenerator';

const App: React.FC = () => {
  const [showTools, setShowTools] = useState(false);

  return (
    <div className="min-h-screen bg-black flex flex-col xl:flex-row">
      {/* Main Content Area - The Poster */}
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        <div className="flex justify-between items-center max-w-4xl mx-auto mb-6">
            <h1 className="text-white/30 text-xs font-mono uppercase tracking-widest">
                Reviewing: FINAL_PRINT_V3.pdf
            </h1>
            <button 
                onClick={() => setShowTools(!showTools)}
                className="xl:hidden bg-neutral-800 text-white px-4 py-2 rounded text-sm font-bold border border-white/10"
            >
                {showTools ? 'View Poster' : 'Open Studio'}
            </button>
        </div>
        
        <div className={`${showTools ? 'hidden xl:block' : 'block'}`}>
            <Poster />
        </div>
      </main>

      {/* Sidebar - Creative Studio Tools */}
      <aside className={`
        xl:w-[400px] border-l border-white/10 bg-neutral-900
        ${showTools ? 'block' : 'hidden xl:block'}
        fixed inset-0 z-50 xl:static
      `}>
          <div className="xl:hidden absolute top-4 right-4">
              <button 
                  onClick={() => setShowTools(false)} 
                  className="text-white p-2"
              >
                  ✕
              </button>
          </div>
        <AssetGenerator />
      </aside>
    </div>
  );
};

export default App;
