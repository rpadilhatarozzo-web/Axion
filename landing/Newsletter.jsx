import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Check, AlertCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      setMessage('Por favor, informe um endereço de e-mail válido.');
      return;
    }

    setStatus('loading');

    // Simulate API request delay
    setTimeout(() => {
      setStatus('success');
      setMessage('Inscrição confirmada! Obrigado por se juntar à newsletter da Axion.');
      setEmail('');
    }, 1000);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-t border-slate-900 select-none text-left relative overflow-hidden">
      {/* Visual Accent Glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-axion-purple/5 filter blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left Info Column */}
        <div className="md:col-span-6 space-y-2">
          <h3 className="text-md sm:text-lg font-black text-white leading-tight">Fique por dentro das novidades</h3>
          <p className="text-xs text-slate-450 leading-relaxed max-w-sm">
            Assine nossa newsletter semanal para receber novidades sobre gestão de holdings, automações financeiras e insights de IA do Axion OS.
          </p>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-6">
          <form onSubmit={handleSubscribe} className="relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-650" />
                <input
                  type="email"
                  value={email}
                  disabled={status === 'loading' || status === 'success'}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Seu e-mail corporativo"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-axion-blue focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500"
                  id="newsletter-email-input"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="bg-gradient-to-r from-axion-blue to-axion-purple hover:opacity-90 active:scale-95 text-white font-extrabold text-xs py-2.5 px-5 rounded-xl transition-all cursor-pointer shrink-0 shadow-lg shadow-axion-blue/15"
                id="newsletter-btn-subscribe"
              >
                {status === 'loading' ? 'Assinando...' : 'Assinar'}
              </button>
            </div>

            {/* Error or Success Feedback Message */}
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute left-0 right-0 mt-2 flex items-center gap-1.5 text-[10px] font-bold text-rose-450 bg-rose-950/20 border border-rose-900/30 rounded-lg p-2"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{message}</span>
                </motion.div>
              )}

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute left-0 right-0 mt-2 flex items-center gap-1.5 text-[10px] font-bold text-emerald-450 bg-emerald-950/20 border border-emerald-900/30 rounded-lg p-2"
                >
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
