import React from 'react';

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-24 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-5%] sm:top-[-10%] left-[-10%] w-[80%] sm:w-[60%] h-[60%] bg-blue-500/5 blur-[60px] sm:blur-[150px] rounded-full opacity-50"></div>
        <div className="absolute bottom-[-5%] sm:bottom-[-10%] right-[-10%] w-[80%] sm:w-[60%] h-[60%] bg-purple-500/5 blur-[60px] sm:blur-[150px] rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10 w-full px-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[8px] sm:text-[10px] font-bold mb-6 sm:mb-8 uppercase tracking-widest animate-reveal">
          <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-blue-500"></span>
          </span>
          Guided Server Management
        </div>

        <h1 className="text-3xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 sm:mb-8 text-slate-900 leading-[1.1] sm:leading-[0.85] px-1 sm:px-2">
          Full control.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Zero Server Stress.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-[15px] sm:text-lg md:text-xl text-slate-600 mb-8 leading-relaxed px-2 sm:px-4">
          The only <strong>Zero-Command</strong> platform designed to let you manage AWS, GCP, or any Linux server through a stunning UI and AI-guided Pipelines.
        </p>

        {/* Core Benefits */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-6 mb-10 sm:mb-12 max-w-5xl mx-auto">
          {[
            { label: 'Zero Stress', icon: '🍃' },
            { label: 'Saves Hours', icon: '⌛' },
            { label: 'Zero Commands', icon: '👓' },
            { label: 'Multi-Cloud', icon: '☁️' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 py-1 sm:py-2 rounded-full bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300">
              <span className="text-sm sm:text-xl">{item.icon}</span>
              <span className="text-[9px] sm:text-sm font-bold text-slate-700 tracking-tight">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-4 w-full sm:w-auto mx-auto">
          <button className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-slate-900 text-white rounded-2xl font-bold transition-all hover:bg-slate-800 shadow-xl shadow-slate-200 text-sm sm:text-base">
            Download App
          </button>
          <button className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold transition-all hover:bg-slate-50 text-sm sm:text-base">
            Explore Features
          </button>
        </div>

        {/* Mock UI Preview */}
        <div className="relative max-w-5xl mx-auto reveal-on-scroll px-1 sm:px-0">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl sm:rounded-[2.5rem] blur opacity-10"></div>
          <div className="relative bg-white rounded-2xl sm:rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 sm:py-4 border-b border-slate-100 bg-slate-50/50">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-slate-200"></div>
              </div>
              <div className="mx-auto flex items-center gap-1.5 text-[7px] sm:text-[10px] font-mono text-slate-400 uppercase tracking-widest truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Connected: AWS-PROD-NODE-01
              </div>
            </div>
            <div className="p-4 sm:p-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
              {[
                { label: 'Pipeline', value: 'Ready', detail: '3 Stages Powered', color: 'bg-orange-500' },
                { label: 'Sandbox', value: 'Isolated', detail: 'Local execution', color: 'bg-blue-500' },
                { label: 'Cloud Status', value: 'Online', detail: 'Global Fleet', color: 'bg-emerald-500' }
              ].map((stat, i) => (
                <div key={i} className={`p-4 sm:p-8 rounded-xl sm:rounded-3xl bg-slate-50 border border-slate-100 text-left transition-all ${i === 2 ? 'col-span-2 lg:col-span-1' : 'col-span-1'}`}>
                  <div className="text-[7px] xs:text-[9px] sm:text-[10px] text-slate-400 uppercase mb-1 xs:mb-3 font-bold tracking-widest">{stat.label}</div>
                  <div className="text-sm xs:text-xl sm:text-3xl font-black text-slate-900 mb-0.5">{stat.value}</div>
                  <div className="flex items-center gap-1.5 xs:gap-2">
                    <div className={`w-1 h-1 xs:w-1.5 xs:h-1.5 rounded-full ${stat.color}`}></div>
                    <div className="text-[7px] xs:text-[9px] sm:text-xs text-slate-500 font-mono tracking-tight">{stat.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 sm:px-10 pb-4 sm:pb-10">
              <div className="p-3 sm:p-5 rounded-xl bg-slate-900 text-[9px] sm:text-xs text-blue-400 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center gap-3 overflow-hidden w-full sm:w-auto">
                  <span className="text-slate-600">$</span>
                  <span className="truncate">ready to deploy frontend...</span>
                </div>
                <div className="w-full sm:w-auto px-4 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-center text-[9px] sm:text-xs">Start Deploy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}