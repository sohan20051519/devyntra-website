import React from 'react';

export default function InstallationSection() {
  return (
    <section className="py-10 sm:py-20 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full -mr-64 -mt-64 opacity-50"></div>

      <div className="max-w-7xl mx-auto reveal-on-scroll">
        <div className="text-center mb-8 sm:mb-12 px-2 sm:px-4">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tighter text-slate-900 leading-tight">Built to be reliable.</h2>
          <p className="text-slate-500 text-[15px] sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Your server stays online and runs smoothly with our smart management system.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 hover:cursor-default">
          {[
            { icon: '🌩️', color: 'hover:border-indigo-500/30 group-hover:text-indigo-600', title: 'Fast Engine', desc: 'Real-time server updates at lightning speed.' },
            { icon: '🧩', color: 'hover:border-emerald-500/30 group-hover:text-emerald-600', title: 'Safe Sync', desc: 'Auto-fixing engine keeps your apps online 24/7.' },
            { icon: '🛡️', color: 'hover:border-purple-500/30 group-hover:text-purple-600', title: 'Privacy First', desc: 'Direct secure connections only. No middle man between you and server.' }
          ].map((item, i) => (
            <div key={i} className={`p-5 xs:p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-slate-50 border border-slate-200 transition-all duration-500 group shadow-sm ${i === 2 ? 'col-span-2 lg:col-span-1' : 'col-span-1'} ${item.color.split(' ')[0]}`}>
              <div className="text-2xl xs:text-3xl sm:text-4xl mb-3 xs:mb-4 sm:mb-6">{item.icon}</div>
              <h3 className={`text-sm xs:text-base sm:text-xl font-bold mb-2 xs:mb-3 sm:mb-4 transition-colors text-slate-900 ${item.color.split(' ')[1]}`}>{item.title}</h3>
              <p className="text-[10px] xs:text-[12px] sm:text-sm leading-relaxed text-slate-500">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center px-4">
          <a href="docs.html" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-slate-200 text-sm sm:text-base">
            Explore Documentation <span className="text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}