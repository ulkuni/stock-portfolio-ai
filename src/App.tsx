
import { ApiKeyManager } from './components/ApiKeyManager';
import { StockInputForm } from './components/StockInputForm';
import { PortfolioTable } from './components/PortfolioTable';
import { AIChat } from './components/AIChat';
import { Briefcase } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 rounded-lg text-white shadow-inner">
              <Briefcase className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">나만의 AI 주식 포트폴리오</h1>
          </div>
          <div className="w-full max-w-sm hidden md:block">
            <ApiKeyManager />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Mobile API Key form */}
        <div className="md:hidden mb-6">
          <ApiKeyManager />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Area: Portfolio Management */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full gap-6">
            <section>
              <StockInputForm />
            </section>
            
            <section className="flex-1 min-h-[400px]">
              <PortfolioTable />
            </section>
          </div>

          {/* Right Area: AI Chat */}
          <div className="lg:col-span-5 xl:col-span-4 h-[600px] lg:h-[calc(100vh-8rem)] min-h-[500px]">
            <AIChat />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
