import { useState, useRef, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User, AlertCircle } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export const AIChat: React.FC = () => {
  const { apiKey, stocks } = useStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: '안녕하세요! 현재 작성하신 주식 장부(포트폴리오)를 바탕으로 투자 상담을 해드립니다. 무엇이 궁금하신가요?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    if (!apiKey) {
      alert('상단에서 Gemini API Key를 먼저 입력 및 저장해 주세요.');
      return;
    }

    const unparsedInput = input;
    setInput('');
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: unparsedInput };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: apiKey });

      const portfolioContext = stocks.length > 0 
        ? `[현재 사용자의 주식 포트폴리오]\n${stocks.map(s => `- ${s.name} (${s.sector}): 매수단가 ${s.price.toLocaleString()}원, 보유수량 ${s.quantity}주, 총액 ${(s.price * s.quantity).toLocaleString()}원, 매수일 ${s.date}`).join('\n')}`
        : '사용자는 현재 등록된 주식이 없습니다.';

      const systemPrompt = `당신은 친절하고 전문적인 투자 컨설턴트입니다. 
당신의 현재 시점은 2026년도 입니다. 연도를 다룰 때 무조건 2026년을 기준으로 설명하세요.
다음 사용자의 포트폴리오 정보를 참고하여 사용자의 질문에 답변해주세요.

${portfolioContext}

답변은 너무 길지 않게 핵심만 정리하고, 알아보기 쉽게 작성해 주세요.`;

      // 과거 기록 중 '오류 메시지'로 뜬 항목은 제외하고 순수 대화만 전달
      const validMessages = messages.slice(1).filter(m => !m.content.startsWith('오류가 발생했습니다'));
      const chatContents = validMessages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      // 새 사용자 메시지 추가
      chatContents.push({ role: 'user', parts: [{ text: unparsedInput }] });

      let response;
      let attempt = 0;
      const maxRetries = 3;

      // 구글 서버 일시적 과부하(503) 시 최대 3번까지 재시도
      while (attempt < maxRetries) {
        try {
          response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: chatContents,
            config: {
              systemInstruction: systemPrompt
            }
          });
          break; // 성공하면 루프 탈출
        } catch (apiError: any) {
          if (apiError.message?.includes('503') && attempt < maxRetries - 1) {
            attempt++;
            // 재시도 요청을 위해 1초~2초 대기
            await new Promise(resolve => setTimeout(resolve, 1500 * attempt));
          } else {
            throw apiError; // 503 이외의 에어나 재시도 초과 시 에러 처리
          }
        }
      }

      if (!response) {
        throw new Error('응답 객체가 없습니다.');
      }

      const modelMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: response.text || '죄송합니다. 응답을 생성하지 못했습니다.',
      };
      
      setMessages((prev) => [...prev, modelMessage]);

    } catch (error: any) {
      console.error(error);
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: `오류가 발생했습니다: ${error.message || 'API 키 혹은 네트워크 상태를 확인해주세요.'}`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full min-h-[500px]">
      <div className="p-4 border-b border-slate-200 bg-slate-50">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Bot className="w-5 h-5 text-emerald-600" />
          AI 투자 상담소
        </h2>
        {!apiKey && (
          <div className="mt-2 text-xs bg-amber-50 text-amber-600 flex items-center gap-1 p-2 rounded border border-amber-200">
            <AlertCircle className="w-4 h-4" /> API 키를 입력해야 상담이 가능합니다.
          </div>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`p-3 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'}`}>
                {msg.content}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-100 border border-slate-200 text-slate-500 text-sm rounded-tl-none flex items-center gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={apiKey ? "무엇이든 물어보세요..." : "API 키를 먼저 입력해주세요"}
            disabled={!apiKey || isLoading}
            className="flex-1 p-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none disabled:bg-slate-50 disabled:text-slate-400 transition"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || !apiKey || isLoading}
            className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-slate-300 flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
