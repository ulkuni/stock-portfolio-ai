import { useState } from 'react';
import { useStore } from '../store/useStore';
import { KeyRound, Eye, EyeOff } from 'lucide-react';

export const ApiKeyManager: React.FC = () => {
  const { apiKey, setApiKey } = useStore();
  const [input, setInput] = useState(apiKey);
  const [show, setShow] = useState(false);

  const handleSave = () => {
    setApiKey(input);
    alert('API 키가 안전하게 저장되었습니다.');
  };

  return (
    <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm border border-slate-200">
      <KeyRound className="w-5 h-5 text-slate-500" />
      <div className="relative flex-1">
        <input
          type={show ? 'text' : 'password'}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Gemini API Key를 입력하세요"
          className="w-full pl-2 pr-8 py-1.5 text-sm border-b border-transparent hover:border-slate-300 focus:border-blue-500 outline-none transition-colors"
        />
        <button
          onClick={() => setShow(!show)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      <button
        onClick={handleSave}
        className="px-4 py-1.5 bg-slate-800 text-white text-sm rounded-md hover:bg-slate-700 transition"
      >
        저장
      </button>
    </div>
  );
};
