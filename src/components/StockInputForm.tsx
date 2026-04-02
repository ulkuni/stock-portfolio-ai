import { useState } from 'react';
import { useStore } from '../store/useStore';
import { PlusCircle } from 'lucide-react';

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
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <PlusCircle className="w-5 h-5 text-blue-600" />
        새로운 주식 추가
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">종목명</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="예: 삼성전자"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">분야 (섹터)</label>
          <input
            type="text"
            value={form.sector}
            onChange={(e) => setForm({ ...form, sector: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="예: 반도체"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">매수일</label>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">매수 단가 (원)</label>
          <input
            type="number"
            required
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">매수 수량 (주)</label>
          <div className="flex gap-2">
            <input
              type="number"
              required
              min="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="0"
            />
            <button
              type="submit"
              className="flex-shrink-0 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium"
            >
              추가
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
