import React from 'react';

export default function AdminSection() {
  return (
    <section className="py-10 sm:py-20 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="order-2 lg:order-1 reveal-on-scroll px-2 sm:px-0">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-purple-600/10 blur-[80px] rounded-full opacity-50"></div>
            <div className="bg-white p-6 sm:p-8 rounded-[1.5rem] sm:rounded-3xl border border-slate-200 relative z-10 shadow-xl shadow-slate-200/50">
              <h4 className="text-xs font-bold text-slate-400 mb-6 uppercase tracking-widest leading-none">System Users</h4>
              <div className="space-y-3">
                {[
                  { user: 'root', group: 'root', status: 'Active', color: 'bg-red-500' },
                  { user: 'deploy-bot', group: 'www-data', status: 'Active', color: 'bg-emerald-500' },
                  { user: 'dev-team', group: 'sudo', status: 'Restricted', color: 'bg-amber-500' }
                ].map((u, i) => (
                  <div key={i} className="flex items-center justify-between p-3.5 sm:p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${u.color}`}></div>
                      <div>
                        <div className="text-[13px] sm:text-sm font-bold text-slate-900 leading-none mb-0.5">{u.user}</div>
                        <div className="text-[9px] sm:text-[10px] text-slate-500 font-mono leading-none">group: {u.group}</div>
                      </div>
                    </div>
                    <button className="text-[9px] sm:text-[10px] font-bold px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg transition-colors leading-none">Manage</button>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 py-3 border border-dashed border-slate-300 rounded-2xl text-[10px] sm:text-xs text-slate-500 hover:text-slate-900 hover:border-slate-400 transition-all font-bold">
                + Create New User
              </button>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 reveal-on-scroll px-2 sm:px-0">
          <div className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 text-[9px] sm:text-[10px] font-bold mb-6 tracking-widest uppercase">
            User Management
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6 sm:mb-8 leading-tight text-slate-900 tracking-tight">
            Manage all users <br />by UI and AI.
          </h2>
          <p className="text-slate-500 text-base sm:text-lg mb-8 leading-relaxed">
            Zero commands required. Quickly add or remove users, manage keys, and organize groups entirely through the UI and AI—<strong>no terminal work needed.</strong>
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Quickly give admin access",
              "Manage security keys",
              "Organize users into groups",
              "Auto-setup user folders"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[13px] sm:text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0"></div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}