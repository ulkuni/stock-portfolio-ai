import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Plus, TrendingUp } from 'lucide-react';

export const StockInputForm: React.FC = () => {
  const addStock = useStore((state) => state.addStock);
  const [form, setForm] = useState({
    name: '',
    sector: '',
    date: new Date().toISOString().split('T')[0],
    price: '',
    quantity: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity) return;

    addStock({
      name: form.name,
      sector: form.sector,
      date: form.date,
      price: Number(form.price),
      quantity: Number(form.quantity),
    });

    setForm({ ...form, name: '', price: '', quantity: '' });
  };

  return (
    <div className="p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-1.5 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
        </div>
        <h2 className="text-base font-semibold text-slate-100">새 포지션 추가</h2>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 ml-1">종목명</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="glass-input w-full p-2.5 rounded-xl text-sm"
            placeholder="예: 삼성전자"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 ml-1">섹터</label>
          <input
            type="text"
            value={form.sector}
            onChange={(e) => setForm({ ...form, sector: e.target.value })}
            className="glass-input w-full p-2.5 rounded-xl text-sm"
            placeholder="예: 반도체"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 ml-1">매수일</label>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="glass-input w-full p-2.5 rounded-xl text-sm text-slate-200"
            style={{ colorScheme: 'dark' }}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 ml-1">단가 (원)</label>
          <input
            type="number"
            required
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="glass-input w-full p-2.5 rounded-xl text-sm"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5 ml-1">수량 (주)</label>
          <div className="flex gap-2">
            <input
              type="number"
              required
              min="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="glass-input w-full p-2.5 rounded-xl text-sm"
              placeholder="0"
            />
            <button
              type="submit"
              className="glass-button flex-shrink-0 px-3.5 py-2.5 rounded-xl flex items-center justify-center transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
