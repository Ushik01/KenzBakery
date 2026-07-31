import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { X, Sparkles, Send, Bot, User, Loader2 } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export const AIAssistantWidget: React.FC = () => {
  const { lang, isAiOpen, setIsAiOpen } = useApp();
  const t = translations[lang];

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial AI Greeting in appropriate language
    if (messages.length === 0) {
      setMessages([
        {
          id: 'init_1',
          sender: 'ai',
          text: t.aiGreeting,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [lang]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isAiOpen) {
    return (
      <button
        onClick={() => setIsAiOpen(true)}
        className="fixed bottom-20 md:bottom-6 ltr:right-6 rtl:left-6 z-40 bg-amber-800 hover:bg-amber-900 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl flex items-center gap-3 transition-all hover:scale-105 active:scale-95 group border-2 border-amber-300/80 cursor-pointer animate-bounce-subtle"
        title={t.askAssistantBtn}
        aria-label="Open Kenz AI Chatbot"
      >
        <div className="relative flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-amber-200 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full ring-2 ring-amber-800 animate-ping" />
        </div>
        <div className="hidden sm:flex flex-col text-start">
          <span className="text-xs font-bold leading-tight tracking-wide">{t.askAssistantBtn}</span>
          <span className="text-[10px] text-amber-200/90 font-light">
            {lang === 'ar' ? 'متصل الآن (n8n Webhook)' : 'Live n8n Assistant'}
          </span>
        </div>
      </button>
    );
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          lang
        })
      });

      const data = await response.json();

      if (data.reply) {
        const aiMsg: ChatMessage = {
          id: 'ai_' + Date.now(),
          sender: 'ai',
          text: data.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        throw new Error(data.error || 'No response from assistant');
      }
    } catch (err: any) {
      console.error('AI Concierge error:', err);
      const fallbackReply = lang === 'ar'
        ? 'أهلاً بك! يسعدنا مساعدتك في اختيار أصناف المخبز أو تخطيط الضيافة. يمكنك تصفح القائمة أو خيارات التوصيل.'
        : 'Welcome! I am delighted to help you select bakery pastries or plan your catering event. Feel free to browse our menu or catering options!';

      setMessages(prev => [
        ...prev,
        {
          id: 'err_' + Date.now(),
          sender: 'ai',
          text: fallbackReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const chips = [t.aiChip1, t.aiChip2, t.aiChip3];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="bg-amber-950 max-w-md w-full h-full flex flex-col justify-between shadow-2xl border-s border-amber-800 text-amber-50 relative">
        
        {/* Header */}
        <div className="p-5 border-b border-amber-800/80 bg-amber-900/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-amber-950 flex items-center justify-center font-bold shadow-md">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base text-amber-100">{t.aiTitle}</h2>
              <p className="text-[11px] text-amber-300/80 font-light">{t.aiSubtitle}</p>
            </div>
          </div>

          <button
            onClick={() => setIsAiOpen(false)}
            className="p-2 rounded-full hover:bg-amber-800 text-amber-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Quick Chips */}
          <div className="space-y-1.5 pt-2">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
              {lang === 'ar' ? 'أسئلة مقترحة:' : 'Quick Questions:'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {chips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip)}
                  className="text-xs bg-amber-900/80 hover:bg-amber-800 text-amber-200 border border-amber-700/60 px-3 py-1.5 rounded-xl transition-all text-start"
                >
                  💡 {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Bubbles */}
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-amber-950 flex items-center justify-center shrink-0 mt-1 font-bold">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-amber-500 text-amber-950 font-medium rounded-te-none shadow-md'
                    : 'bg-amber-900/70 text-amber-100 border border-amber-800 rounded-ts-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div className={`text-[9px] mt-1 text-end ${m.sender === 'user' ? 'text-amber-950/70' : 'text-amber-400/60'}`}>
                  {m.time}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-amber-800 text-amber-200 flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2 items-center text-amber-300 text-xs p-3 bg-amber-900/50 rounded-2xl border border-amber-800/60 w-fit animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              <span>{t.aiThinking}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 border-t border-amber-800/80 bg-amber-900/40 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={t.aiPlaceholder}
            className="flex-1 p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="p-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold disabled:opacity-50 transition-all shadow-md active:scale-95 shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
