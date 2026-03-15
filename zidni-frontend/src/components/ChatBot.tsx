import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { useLang } from '../lib/language';
import { api } from '../lib/api';

interface Message {
  text: string;
  isUser: boolean;
}

export default function ChatBot() {
  const { t, lang, isAr } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        text: isAr
          ? 'مرحباً بك في زيدني! كيف يمكنني مساعدتك اليوم؟'
          : 'Bienvenue chez Zidni ! Comment puis-je vous aider ?',
        isUser: false,
      }]);
    }
  }, [isOpen, isAr, messages.length]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, isUser: true }]);
    setLoading(true);
    try {
      const res = await api.chat(userMsg, lang);
      setMessages(prev => [...prev, { text: res.response, isUser: false }]);
    } catch {
      setMessages(prev => [...prev, {
        text: isAr ? 'عذراً، حدث خطأ. حاول مرة أخرى.' : 'Désolé, une erreur est survenue.',
        isUser: false,
      }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-20 md:bottom-6 ${isAr ? 'left-4 md:left-6' : 'right-4 md:right-6'} z-50 w-14 h-14 bg-navy-deep rounded-full shadow-lg flex items-center justify-center text-white hover:bg-navy-mid transition-colors ${!isOpen ? 'animate-chatbot-bounce' : ''}`}
        style={{ animationIterationCount: 'infinite', animationDelay: '5s' }}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-36 md:bottom-24 ${isAr ? 'left-4 md:left-6' : 'right-4 md:right-6'} z-50 w-[calc(100vw-32px)] md:w-[340px] max-h-[500px] bg-white border border-border/50 rounded-xl shadow-2xl flex flex-col animate-slide-up overflow-hidden`}>
          {/* Header */}
          <div className="bg-navy-deep px-4 py-3 rounded-t-xl">
            <h3 className="text-white font-cairo font-semibold text-sm">
              {t('مساعد زيدني', 'Assistant Zidni')}
            </h3>
            <p className="text-white/60 font-cairo text-[11px]">
              {t('نرد عليك خلال ثوانٍ', 'Nous répondons en quelques secondes')}
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80 min-h-[200px]" dir={isAr ? 'rtl' : 'ltr'}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.isUser ? (isAr ? 'justify-start' : 'justify-end') : (isAr ? 'justify-end' : 'justify-start')}`}>
                <div className={`max-w-[80%] px-3 py-2 text-[13px] font-cairo leading-relaxed ${
                  msg.isUser
                    ? `bg-navy-deep text-white rounded-xl ${isAr ? 'rounded-br-none' : 'rounded-bl-none'}`
                    : `bg-border-light text-ink-mid rounded-xl ${isAr ? 'rounded-bl-none' : 'rounded-br-none'}`
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className={`flex ${isAr ? 'justify-end' : 'justify-start'}`}>
                <div className="bg-border-light text-ink-light rounded-xl px-4 py-2 text-sm">
                  <span className="animate-pulse">...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-3">
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
              className="flex gap-2"
              dir={isAr ? 'rtl' : 'ltr'}
            >
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder={t('اكتب رسالتك...', 'Écrivez votre message...')}
                className="flex-1 border border-border rounded-md px-3 py-2 text-sm font-cairo focus:outline-none focus:border-navy-deep transition-colors"
                dir={isAr ? 'rtl' : 'ltr'}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-navy-deep text-white p-2 rounded-md hover:bg-navy-mid transition-colors disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
