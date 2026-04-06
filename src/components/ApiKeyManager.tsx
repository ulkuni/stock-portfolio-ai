import { useState } from 'react';
import { useStore } from '../store/useStore';
import { KeyRound, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export const ApiKeyManager: React.FC = () => {
  const { apiKey, setApiKey } = useStore();
  const [input, setInput] = useState(apiKey);
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setApiKey(input);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 bg-slate-900/40 p-1.5 rounded-xl border border-white/5 backdrop-blur-sm transition-all focus-within:border-indigo-500/50 focus-within:bg-slate-900/60 shadow-inner">
      <div className="pl-2">
        <KeyRound className="w-4 h-4 text-indigo-400" />
      </div>
      <div className="relative flex-1">
        <input
          type={show ? 'text' : 'password'}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Gemini API Key"
          className="w-full pl-2 pr-8 py-1 text-sm bg-transparent border-none text-slate-200 placeholder:text-slate-600 focus:ring-0 outline-none"
        />
        <button
          onClick={() => setShow(!show)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
        >
          {show ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        </button>
      </div>
      <button
        onClick={handleSave}
        className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 text-xs font-medium rounded-lg border border-white/5 transition-all flex items-center gap-1 active:scale-95"
      >
        {saved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : 'Save'}
      </button>
    </div>
  );
};
