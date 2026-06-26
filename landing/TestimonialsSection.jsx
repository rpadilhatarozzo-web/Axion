import React from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../../data/landing';

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-900/35 border-t border-slate-900 select-none text-left" id="landing-testimonials">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] bg-slate-800 border border-slate-750 rounded-full px-2.5 py-1 text-slate-400 font-extrabold uppercase">
            Depoimentos
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            O que dizem os grandes líderes
          </h2>
          <p className="text-xs sm:text-sm text-slate-450">
            Holdings e empresas em crescimento confiam na segurança e na IA do Axion OS.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-axion-card border border-slate-800 rounded-3xl p-5 flex flex-col justify-between hover:border-slate-700/60 transition-all duration-300"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < test.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-750'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{test.text}"
                </p>
              </div>

              {/* Profile details */}
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-900">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-9 h-9 rounded-full border border-slate-800 object-cover"
                />
                <div>
                  <span className="text-xs font-bold text-white block">{test.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {test.role} na <span className="text-axion-blue font-bold">{test.company}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
