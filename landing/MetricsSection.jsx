import React from 'react';
import { METRICS } from '../../data/landing';

export default function MetricsSection() {
  return (
    <section className="py-16 bg-[#111827]/40 border-y border-slate-900 select-none text-left" id="landing-metrics">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {METRICS.map((metric, i) => (
            <div key={i} className="space-y-1.5 text-center lg:text-left">
              <span className="text-3xl font-black text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                {metric.value}
              </span>
              <h4 className="text-xs font-bold text-slate-350">{metric.label}</h4>
              <p className="text-[10px] text-slate-500 leading-normal max-w-[200px] mx-auto lg:mx-0">
                {metric.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
