import React from 'react';

export default function DevAISection() {
  return (
    <section className="py-10 sm:py-20 px-4 relative overflow-hidden bg-white">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none opacity-50"></div>

      <div className="max-w-4xl mx-auto text-center reveal-on-scroll px-2 sm:px-0">
        <div className="text-4xl sm:text-6xl mb-6 sm:mb-8">🤖</div>
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-6 sm:mb-8 text-slate-900 leading-tight">Manage all <br className="sm:hidden" />by UI and AI.</h2>
        <p className="text-base sm:text-xl text-slate-600 mb-10 sm:mb-12 leading-relaxed font-medium px-2 sm:px-0">
          Zero commands required. DevAI understands your server's state and executes complex tasks for you—<strong>all through a simple chat interface.</strong>
        </p>

        <div className="bg-slate-50 border border-slate-200 p-5 sm:p-6 rounded-[1.5rem] sm:rounded-3xl text-left max-w-2xl mx-auto relative shadow-2xl shadow-slate-200/50">
          <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-blue-600 text-white text-[8px] sm:text-[10px] font-bold px-2 py-1 sm:px-3 sm:py-1 rounded-full shadow-lg">BETA</div>
          <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 text-sm sm:text-base">👤</div>
            <div className="p-3 sm:p-4 bg-white border border-slate-100 rounded-2xl rounded-tl-none text-xs sm:text-sm text-slate-600 shadow-sm leading-relaxed">
              "Configure Nginx for my new React application with SSL."
            </div>
          </div>
          <div className="flex items-start gap-3 sm:gap-4 flex-row-reverse">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-white text-sm sm:text-base">✨</div>
            <div className="p-3 sm:p-4 bg-blue-600 text-white rounded-2xl rounded-tr-none text-xs sm:text-sm shadow-xl shadow-blue-600/20 leading-relaxed">
              "I've generated a secure Nginx configuration, requested a Let's Encrypt certificate, and applied the changes. Your site is live."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}