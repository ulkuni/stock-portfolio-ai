import { ApiKeyManager } from './components/ApiKeyManager';
import { StockInputForm } from './components/StockInputForm';
import { PortfolioTable } from './components/PortfolioTable';
import { AIChat } from './components/AIChat';
import { Briefcase } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen font-sans flex flex-col">
      {/* Premium Glass Header */}
      <header className="sticky top-0 z-50 glass-panel border-x-0 border-t-0 border-b border-white/5 rounded-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <Briefcase className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Nexus Portfolio
            </h1>
          </div>
          <div className="w-full max-w-sm hidden md:block">
            <ApiKeyManager />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Mobile API Key form */}
        <div className="md:hidden mb-6">
          <ApiKeyManager />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          {/* Left Area: Portfolio Management */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
            <section className="glass-panel rounded-2xl p-1 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <StockInputForm />
            </section>
            
            <section className="flex-1 min-h-[400px] glass-panel rounded-2xl overflow-hidden flex flex-col">
              <PortfolioTable />
            </section>
          </div>

          {/* Right Area: AI Chat */}
          <div className="lg:col-span-5 xl:col-span-4 h-[600px] lg:h-[calc(100vh-8rem)] min-h-[500px] glass-panel rounded-2xl overflow-hidden flex flex-col">
            <AIChat />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
