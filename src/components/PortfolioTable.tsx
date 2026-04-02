
import { useStore } from '../store/useStore';
import { Trash2 } from 'lucide-react';

export const PortfolioTable: React.FC = () => {
  const { stocks, removeStock } = useStore();

  const totalInvestment = stocks.reduce((sum, stock) => sum + stock.price * stock.quantity, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
        <h2 className="text-lg font-bold">나만의 비밀 장부</h2>
        <div className="text-sm font-medium text-slate-600 bg-white px-3 py-1 rounded border border-slate-200 shadow-sm">
          총 투자 금액: <span className="text-blue-600 font-bold ml-1">{totalInvestment.toLocaleString()}원</span>
        </div>
      </div>
      <div className="overflow-x-auto flex-1 p-0">
        <table className="w-full text-left text-sm whitespace-nowrap min-w-[600px]">
          <thead className="bg-slate-50 text-slate-500 sticky top-0 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 font-medium">종목명</th>
              <th className="px-4 py-3 font-medium">섹터</th>
              <th className="px-4 py-3 font-medium">매수일</th>
              <th className="px-4 py-3 font-medium text-right">매수 단가</th>
              <th className="px-4 py-3 font-medium text-right">수량</th>
              <th className="px-4 py-3 font-medium text-right">투자 금액</th>
              <th className="px-4 py-3 font-medium text-center">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {stocks.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-slate-400">
                  주식 내역이 없습니다. 새로운 주식을 추가해 보세요.
                </td>
              </tr>
            ) : (
              stocks.map((stock) => (
                <tr key={stock.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{stock.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs border border-slate-200">
                      {stock.sector}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{stock.date}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{stock.price.toLocaleString()}원</td>
                  <td className="px-4 py-3 text-right text-slate-600">{stock.quantity}주</td>
                  <td className="px-4 py-3 text-right font-medium text-slate-800">
                    {(stock.price * stock.quantity).toLocaleString()}원
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => removeStock(stock.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-1"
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
