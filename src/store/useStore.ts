import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Stock {
  id: string;
  name: string;
  sector: string;
  date: string;
  price: number;
  quantity: number;
}

interface PortfolioState {
  stocks: Stock[];
  apiKey: string;
  addStock: (stock: Omit<Stock, 'id'>) => void;
  removeStock: (id: string) => void;
  setApiKey: (key: string) => void;
}

// 초기 데이터
const initialStocks: Stock[] = [
  { id: '1', name: '삼성전자', sector: '반도체', date: '2026-01-15', price: 75000, quantity: 100 },
  { id: '2', name: '애플', sector: 'IT', date: '2026-02-20', price: 230000, quantity: 20 },
  { id: '3', name: 'HD현대일렉트릭', sector: '전력기기', date: '2026-03-01', price: 150000, quantity: 50 },
];

export const useStore = create<PortfolioState>()(
  persist(
    (set) => ({
      stocks: initialStocks,
      apiKey: '',
      addStock: (stock) =>
        set((state) => ({
          stocks: [...state.stocks, { ...stock, id: crypto.randomUUID() }],
        })),
      removeStock: (id) =>
        set((state) => ({
          stocks: state.stocks.filter((s) => s.id !== id),
        })),
      setApiKey: (key) => set({ apiKey: key }),
    }),
    {
      name: 'portfolio-storage', // 이 이름으로 localStorage에 저장됩니다.
    }
  )
);
