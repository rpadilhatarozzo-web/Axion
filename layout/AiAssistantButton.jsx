import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, X, Send, Bot, User, Sparkles } from 'lucide-react';

const suggestionPills = [
  { text: 'Mostre vendas do mês', query: 'vendas' },
  { text: 'Projetos atrasados', query: 'projetos' },
  { text: 'Fluxo de caixa', query: 'caixa' },
];

const mockResponses = {
  vendas: 'As vendas consolidadas deste mês somam **R$ 453.830,00**, registrando um crescimento de **12%** em relação ao mês anterior. As filiais de destaque são a Filial Norte e a Loja Centro.',
  projetos: 'Atualmente temos **3 projetos com marcos atrasados**: (1) *Website Premium SaaS* (atraso crítico de 15 dias), (2) *Migração Módulo Financeiro* (atraso de 4 dias) e (3) *Portal Fidelidade* (atraso de 2 dias).',
  caixa: 'O fluxo de caixa projetado para esta semana apresenta um saldo positivo de **R$ 38.250,00**, com entradas estimadas de R$ 127.540,00 e saídas operacionais programadas de R$ 89.290,00.',
  default: 'Entendi a sua dúvida. Como assistente de IA do **AXION**, posso te ajudar a analisar métricas financeiras, status de projetos, CRM e estoque. Experimente clicar em uma das sugestões acima ou pergunte algo específico!'
};

export default function AiAssistantButton({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Olá Ryan! Sou o assistente de IA do **AXION**. Como posso ajudar no seu dia de hoje?',
      time: 'Agora'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    // Trigger AI response simulation
    setIsTyping(true);
    setTimeout(() => {
      // Find matching query keywords
      const cleaned = text.toLowerCase();
      let responseKey = 'default';
      if (cleaned.includes('venda') || cleaned.includes('faturamento')) {
        responseKey = 'vendas';
      } else if (cleaned.includes('projeto') || cleaned.includes('atras')) {
        responseKey = 'projetos';
      } else if (cleaned.includes('caixa') || cleaned.includes('fluxo')) {
        responseKey = 'caixa';
      }

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: mockResponses[responseKey],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Cyan Action Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-axion-cyan to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white flex items-center justify-center shadow-xl shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:scale-105 transition-all duration-300 border border-cyan-300/30 cursor-pointer"
        title="Falar com o Assistente de IA"
      >
        {Cpu ? <Cpu className="w-6 h-6 animate-pulse" /> : null}
      </button>

      {/* Slide-out AI Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
            {/* Clickable Backdrop overlay */}
            <div
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-sm pointer-events-auto"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-axion-secondary border-l border-slate-800 shadow-2xl flex flex-col h-full pointer-events-auto"
              >
                {/* AI Drawer Header */}
                <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-axion-cyan/15 border border-axion-cyan/35 flex items-center justify-center text-axion-cyan shadow-sm shadow-axion-cyan/10">
                      {Sparkles ? <Sparkles className="w-4.5 h-4.5" /> : null}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white leading-none mb-1">Axion AI Assistant</span>
                      <span className="text-[10px] font-bold text-axion-cyan uppercase tracking-wider flex items-center gap-1.5 leading-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        Online e treinado
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-lg bg-axion-card hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                  >
                    {X ? <X className="w-4 h-4" /> : null}
                  </button>
                </div>

                {/* Suggestions header area */}
                <div className="p-4 bg-axion-card/35 border-b border-slate-850 shrink-0">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Sugestões de Análise</span>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestionPills.map((pill, index) => (
                      <button
                        key={index}
                        onClick={() => handleSend(pill.text)}
                        className="px-3 py-1.5 rounded-full bg-axion-card border border-slate-800 hover:border-axion-cyan/45 text-[10px] font-semibold text-slate-300 hover:text-axion-cyan transition-all duration-300 cursor-pointer"
                      >
                        {pill.text}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Message Scrollable Container */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar bg-axion-bg/10">
                  {messages.map((msg) => {
                    const isAi = msg.sender === 'ai';
                    return (
                      <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isAi ? 'self-start' : 'self-end ml-auto flex-row-reverse'}`}>
                        {/* Avatar */}
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                          isAi
                            ? 'bg-axion-cyan/10 border-axion-cyan/20 text-axion-cyan'
                            : 'bg-axion-blue/10 border-axion-blue/20 text-axion-blue'
                        }`}>
                          {isAi 
                            ? (Bot ? <Bot className="w-4 h-4" /> : null) 
                            : (User ? <User className="w-4 h-4" /> : null)}
                        </div>

                        {/* Speech Bubble */}
                        <div className="flex flex-col gap-1">
                          <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            isAi
                              ? 'bg-axion-card/70 border border-slate-800/80 text-slate-200 rounded-tl-sm'
                              : 'bg-gradient-to-br from-axion-blue/20 to-axion-purple/10 border border-axion-blue/20 text-slate-200 rounded-tr-sm'
                          }`}>
                            {/* Simple bold/italic markdown parser */}
                            <span dangerouslySetInnerHTML={{
                              __html: msg.text
                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                            }} />
                          </div>
                          <span className={`text-[8px] font-semibold text-slate-500 ${isAi ? 'text-left' : 'text-right'}`}>
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing Simulator Loader */}
                  {isTyping && (
                    <div className="flex gap-3 max-w-[85%] self-start">
                      <div className="w-8 h-8 rounded-lg bg-axion-cyan/10 border border-axion-cyan/20 flex items-center justify-center text-axion-cyan shrink-0">
                        {Bot ? <Bot className="w-4 h-4" /> : null}
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="p-3 bg-axion-card/70 border border-slate-800/80 rounded-2xl rounded-tl-sm flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-axion-cyan animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-axion-cyan animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-axion-cyan animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Text input footer bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend(inputValue);
                  }}
                  className="p-4 border-t border-slate-800 bg-axion-card shrink-0 flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Pergunte ao Axion AI..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={isTyping}
                    className="flex-1 bg-axion-secondary/80 border border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-slate-100 placeholder-slate-500 focus:border-axion-cyan/50 focus:outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    className="w-8 h-8 rounded-xl bg-gradient-to-tr from-axion-cyan to-blue-500 hover:from-cyan-400 hover:to-blue-400 flex items-center justify-center text-white disabled:opacity-40 disabled:hover:from-axion-cyan transition-all duration-300 cursor-pointer shrink-0"
                  >
                    {Send ? <Send className="w-3.5 h-3.5" /> : null}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
