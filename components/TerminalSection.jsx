import React from 'react';

export default function TerminalSection() {
  return (
    <section className="py-10 sm:py-20 px-4 sm:px-6 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="reveal-on-scroll px-2 sm:px-0">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold mb-6 tracking-tight text-slate-900 leading-tight">
            For when you want it,<br />
            <span className="text-blue-600">powered by AI.</span>
          </h2>
          <p className="text-slate-500 text-[15px] sm:text-lg mb-8 leading-relaxed px-1 sm:px-0">
            Manage your server with zero commands. Need the terminal? Let our AI generate the commands for you and manage everything via the UI.
          </p>
          <div className="space-y-5 sm:space-y-6">
            {[
              { icon: '🤖', title: 'AI-Powered Terminal', desc: "Don't remember the syntax? Tell the AI what you want, it writes the command.", color: 'bg-blue-500/10 border-blue-500/20' },
              { icon: '✨', title: 'Zero Command Mgmt', desc: "Every feature is accessible via the UI. Manage files, users, and apps easily.", color: 'bg-purple-500/10 border-purple-500/20' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 border text-xl ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1 text-sm sm:text-base leading-tight">{item.title}</h4>
                  <p className="text-slate-500 text-[12px] sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-on-scroll relative group pt-8 lg:pt-0">
          <div className="absolute -inset-4 bg-blue-600/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-white/5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500/70"></div>
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-500/70"></div>
                <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-500/70"></div>
              </div>
              <span className="text-[8px] sm:text-[10px] font-mono text-slate-500 ml-2 truncate">devyntra ~ ssh root@prod-1</span>
            </div>
            <div className="p-4 sm:p-6 font-mono text-[10px] sm:text-sm leading-relaxed min-h-[220px] sm:min-h-[300px] bg-slate-950 overflow-x-auto">
              <div className="text-slate-400 mb-2">devyntra:~$ ssh prod-server</div>
              <div className="text-emerald-400 mb-2">Connected to Ubuntu...</div>
              <div className="text-slate-500 mb-4">Last login: Mon Jan 16</div>
              <div className="flex gap-2 items-center">
                <span className="text-blue-400">root@prod-1:~$</span>
                <span className="w-1.5 h-3.5 sm:w-2 sm:h-5 bg-white/50 animate-pulse"></span>
              </div>
              <div className="mt-6 p-2 sm:p-3 bg-white/5 rounded-lg border border-white/5 text-[9px] sm:text-xs text-slate-400">
                <span className="text-yellow-500 font-bold">AI:</span> Command generated safely.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}