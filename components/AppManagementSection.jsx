import React from 'react';

export default function AppManagementSection() {
    const apps = [
        { name: 'frontend-api', type: 'Node.js', manager: 'PM2', status: 'Running', cpu: '0.8%', mem: '42MB' },
        { name: 'redis-cache', type: 'Redis', manager: 'Docker', status: 'Running', cpu: '0.2%', mem: '12MB' },
        { name: 'worker-v1', type: 'Go', manager: 'Systemd', status: 'Stopped', cpu: '0%', mem: '0MB' }
    ];

    return (
        <section className="py-10 sm:py-24 px-4 bg-slate-50/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8 sm:mb-16 reveal-on-scroll px-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-[9px] sm:text-[10px] font-bold mb-6 uppercase tracking-widest">
                        App Lifecycle
                    </div>
                    <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        Deploy & Manage <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">in total control.</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-[15px] sm:text-lg text-slate-600 px-2 sm:px-4 leading-relaxed">
                        Manage PM2, Docker, and Systemd entirely through the UI and AI. <strong>Zero terminal commands required</strong> to keep your apps running perfectly.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Visual Mock - App Dashboard */}
                    <div className="relative reveal-on-scroll px-1 sm:px-0">
                        <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 blur-3xl rounded-full opacity-50"></div>
                        <div className="relative bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-5 sm:p-8">
                            <div className="flex items-center justify-between mb-6 sm:mb-8 font-bold">
                                <h3 className="text-sm sm:text-lg text-slate-900">Apps</h3>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 rounded-lg bg-emerald-100 text-emerald-700 text-[8px] sm:text-[10px] font-bold">3 ACTIVE</span>
                                </div>
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                {apps.map((app, i) => (
                                    <div key={i} className="group p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white transition-all duration-300">
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-white shadow-lg text-xs sm:text-base flex-shrink-0 ${app.status === 'Running' ? 'bg-emerald-500' : 'bg-slate-400'}`}>
                                                    {app.name[0].toUpperCase()}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-bold text-slate-900 text-[13px] sm:text-base truncate">{app.name}</div>
                                                    <div className="text-[9px] sm:text-xs text-slate-500 flex items-center gap-1.5 sm:gap-2">
                                                        <span>{app.type}</span>
                                                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                                        <span className="font-mono text-emerald-600">{app.manager}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 mt-1 sm:mt-0">
                                                <div className="text-left sm:text-right">
                                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Usage</div>
                                                    <div className="text-[10px] sm:text-xs font-mono text-slate-700">{app.cpu} / {app.mem}</div>
                                                </div>
                                                <div className="flex gap-2">
                                                    {app.status === 'Running' ? (
                                                        <>
                                                            <button className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-orange-500 transition-all shadow-sm">
                                                                <span className="text-base sm:text-lg leading-none italic">↻</span>
                                                            </button>
                                                            <button className="p-2 sm:p-2.5 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-500 transition-all shadow-sm">
                                                                <span className="text-base sm:text-lg leading-none">■</span>
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-[9px] sm:text-xs font-bold shadow-lg shadow-emerald-200">
                                                            START
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 sm:mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-[8px] sm:text-[10px]">
                                <span className="text-slate-500 italic">Advanced Auth Enabled</span>
                                <div className="text-emerald-600 font-bold">
                                    AUTO-RESTART: ON
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features Detail */}
                    <div className="grid grid-cols-2 gap-3 xs:gap-4 sm:gap-6 reveal-on-scroll px-1 sm:px-0">
                        {[
                            {
                                title: 'Multi-Manager',
                                desc: 'Switch between PM2, Docker Compose, or Systemd services.',
                                icon: '⚙️',
                                color: 'bg-emerald-100 text-emerald-600'
                            },
                            {
                                title: 'No-Command',
                                desc: 'Upload code or connect GitHub. We handle initialization.',
                                icon: '🚀',
                                color: 'bg-blue-100 text-blue-600'
                            },
                            {
                                title: 'App Store',
                                desc: '1-click installers for Nginx, Docker, MongoDB and more.',
                                icon: '🛒',
                                color: 'bg-purple-100 text-purple-600'
                            },
                            {
                                title: 'Lifecycle',
                                desc: 'Restart, stop, or delete apps with zero terminal pain.',
                                icon: '⚡',
                                color: 'bg-orange-100 text-orange-600'
                            }
                        ].map((f, i) => (
                            <div key={i} className={`group p-4 xs:p-5 sm:p-6 rounded-xl sm:rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 ${i === 0 || i === 3 ? 'col-span-2' : 'col-span-1'}`}>
                                <div className={`w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl ${f.color} flex items-center justify-center text-lg xs:text-xl sm:text-2xl mb-3 xs:mb-4 group-hover:scale-110 transition-transform`}>
                                    {f.icon}
                                </div>
                                <h4 className="font-bold text-slate-900 mb-1 xs:mb-2 text-[12px] xs:text-[14px] sm:text-base leading-tight tracking-tight">{f.title}</h4>
                                <p className="text-[10px] xs:text-[12px] sm:text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
