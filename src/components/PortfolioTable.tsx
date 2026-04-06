import { useStore } from '../store/useStore';
import { Trash2, Wallet } from 'lucide-react';

export const PortfolioTable: React.FC = () => {
  const { stocks, removeStock } = useStore();

  const totalInvestment = stocks.reduce((sum, stock) => sum + stock.price * stock.quantity, 0);

  return (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-white/5 flex justify-between items-center bg-slate-900/30">
        <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
          <Wallet className="w-4 h-4 text-purple-400" />
          내 장부
        </h2>
        <div className="text-sm font-medium text-slate-300 bg-slate-950/50 px-3.5 py-1.5 rounded-full border border-white/5 shadow-inner">
          Total: <span className="text-indigo-400 font-bold ml-1">{totalInvestment.toLocaleString()}원</span>
        </div>
      </div>
      <div className="overflow-x-auto flex-1 p-0">
        <table className="w-full text-left text-sm whitespace-nowrap min-w-[600px]">
          <thead className="bg-slate-900/80 text-slate-400 sticky top-0 border-b border-white/5 backdrop-blur-md z-10">
            <tr>
              <th className="px-5 py-3 font-medium">종목명</th>
              <th className="px-5 py-3 font-medium">섹터</th>
              <th className="px-5 py-3 font-medium">매수일</th>
              <th className="px-5 py-3 font-medium text-right">단가</th>
              <th className="px-5 py-3 font-medium text-right">수량</th>
              <th className="px-5 py-3 font-medium text-right text-indigo-300">금액</th>
              <th className="px-5 py-3 font-medium text-center">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {stocks.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-slate-500">
                  등록된 포지션이 없습니다.
                </td>
              </tr>
            ) : (
              stocks.map((stock) => (
                <tr key={stock.id} className="hover:bg-slate-800/50 transition-colors group">
                  <td className="px-5 py-3.5 font-medium text-slate-200">{stock.name}</td>
                  <td className="px-5 py-3.5">
                    <span className="bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded-md text-xs border border-indigo-500/20">
                      {stock.sector}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400 font-light">{stock.date}</td>
                  <td className="px-5 py-3.5 text-right text-slate-300">{stock.price.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-right text-slate-300">{stock.quantity}</td>
                  <td className="px-5 py-3.5 text-right font-medium text-slate-200">
                    {(stock.price * stock.quantity).toLocaleString()}
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <button
                      onClick={() => removeStock(stock.id)}
                      className="text-slate-500 hover:text-rose-400 transition-colors p-1.5 rounded-lg hover:bg-rose-400/10 md:opacity-0 group-hover:opacity-100"
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4 mx-auto" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
