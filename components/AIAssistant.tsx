import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Minus, Cpu } from 'lucide-react';
import { getAIRecommendation } from '../services/gemini';
import { Product } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistantProps {
  products: Product[];
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ products }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Welcome to Youngkraft Central. I'm your architectural concierge. How can I assist with your project vision or infrastructure needs in Ghana today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    
    // Pass context that pricing is in GH₵
    const GhPrompt = `${userMessage} (Note: All pricing is in Ghana Cedis - GH₵)`;
    const recommendation = await getAIRecommendation(GhPrompt, products);
    setMessages(prev => [...prev, { role: 'assistant', content: recommendation || '' }]);
    setIsLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-10 right-10 z-50 p-6 rounded-[2rem] shadow-2xl transition-all duration-500 hover:scale-110 ${isOpen ? 'opacity-0 pointer-events-none' : 'bg-slate-900 text-white shadow-emerald-100'}`}
      >
        <Sparkles size={28} />
      </button>

      <div className={`fixed bottom-10 right-10 z-50 w-[90vw] max-w-[450px] h-[650px] bg-white rounded-[4rem] shadow-[0_60px_100px_-20px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16, 1, 0.3, 1)] ${isOpen ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95 pointer-events-none'}`}>
        <div className="p-10 bg-slate-900 text-white flex items-center justify-between border-b border-gray-50">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-[#C9F270] rounded-[1.5rem] flex items-center justify-center text-slate-900 shadow-xl"><Cpu size={28} /></div>
            <div>
              <h2 className="text-sm font-black uppercase tracking-widest">Studio AI</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Arch_V2 Active</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-colors text-white/60"><Minus size={24} /></button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center border border-gray-100 ${msg.role === 'assistant' ? 'bg-[#E7F3EF] text-emerald-600' : 'bg-gray-100 text-slate-500'}`}>
                {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className={`max-w-[85%] rounded-[2rem] px-6 py-5 text-sm leading-relaxed font-medium ${msg.role === 'assistant' ? 'bg-gray-50 text-slate-800' : 'bg-[#C9F270] text-slate-900 shadow-sm'}`}>{msg.content}</div>
            </div>
          ))}
          {isLoading && <div className="flex gap-5 animate-pulse"><div className="w-10 h-10 rounded-2xl bg-gray-50" /><div className="bg-gray-50 rounded-[2rem] px-6 py-5 w-3/4 h-16 border border-gray-100" /></div>}
        </div>

        <form onSubmit={handleSubmit} className="p-8 bg-white border-t border-gray-50">
          <div className="relative flex items-center bg-gray-50 rounded-[2rem] border border-gray-100 focus-within:border-emerald-500 transition-all shadow-inner">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Project discovery input..." className="w-full bg-transparent border-none pl-8 pr-16 py-6 text-sm font-medium text-slate-900 focus:ring-0 outline-none placeholder:text-slate-400" />
            <button type="submit" disabled={isLoading} className="absolute right-3 p-4 bg-slate-900 text-white rounded-[1.5rem] disabled:opacity-50 hover:bg-emerald-600 transition-colors shadow-xl"><Send size={20} /></button>
          </div>
        </form>
      </div>
    </>
  );
};