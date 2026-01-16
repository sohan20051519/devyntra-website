import React from 'react';

export default function SecuritySection() {
    return (
        <section className="py-10 sm:py-24 px-4 bg-slate-50/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-8 sm:mb-16 reveal-on-scroll px-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-red-600 text-[9px] sm:text-[10px] font-bold mb-6 uppercase tracking-widest">
                        Security & Defense
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        Firewall & SSL. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">Locked down in seconds.</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 px-4">
                        Manage UFW firewall rules and SSL certificates entirely via the UI and AI. <strong>No complex security commands required</strong> to keep your server locked down.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                    {/* UFW Firewall Mock */}
                    <div className="reveal-on-scroll px-2 sm:px-0">
                        <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">
                            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    <span className="text-[10px] sm:text-xs font-bold text-slate-900 uppercase tracking-widest leading-none">UFW Status: Active</span>
                                </div>
                                <button className="text-[9px] sm:text-[10px] font-bold text-red-600 hover:text-red-700">DISABLE</button>
                            </div>
                            <div className="p-5 sm:p-6">
                                <div className="space-y-2 sm:space-y-3">
                                    {[
                                        { port: '80', proto: 'TCP', action: 'ALLOW', label: 'HTTP Traffic' },
                                        { port: '443', proto: 'TCP', action: 'ALLOW', label: 'HTTPS Traffic' },
                                        { port: '22', proto: 'TCP', action: 'LIMIT', label: 'SSH Security' },
                                        { port: '3306', proto: 'TCP', action: 'DENY', label: 'Database' },
                                    ].map((rule, i) => (
                                        <div key={i} className="flex items-center justify-between p-2.5 sm:p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className="w-8 sm:w-10 font-mono text-[12px] sm:text-sm font-bold text-slate-900">{rule.port}</div>
                                                <div>
                                                    <div className="text-[11px] sm:text-xs font-bold text-slate-800 leading-none mb-0.5">{rule.label}</div>
                                                    <div className="text-[9px] text-slate-400 font-mono leading-none">{rule.proto}</div>
                                                </div>
                                            </div>
                                            <div className={`px-2 py-0.5 rounded text-[9px] font-black tracking-tighter ${rule.action === 'ALLOW' ? 'bg-emerald-100 text-emerald-700' :
                                                rule.action === 'LIMIT' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {rule.action}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-6 py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 font-bold text-[10px] sm:text-xs hover:border-slate-300 hover:text-slate-500 transition-all">
                                    + ADD NEW FIREWALL RULE
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* SSL & Certs Details */}
                    <div className="flex flex-col justify-center reveal-on-scroll px-2 sm:px-0">
                        <div className="space-y-4 sm:space-y-8">
                            <div className="p-6 sm:p-8 rounded-[1.5rem] sm:rounded-3xl bg-white border border-slate-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-5 group-hover:scale-110 transition-transform">
                                    <span className="text-4xl sm:text-6xl text-slate-900">🔒</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">SSL Management</h3>
                                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                                    Deploy and renew Let's Encrypt certificates for any domain in one click. Devyntra manages the entire challenge process and automated renewal hooks.
                                </p>
                                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-[9px] sm:text-[10px] font-bold">
                                        RENEWALS: AUTOMATED
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-[9px] sm:text-[10px] font-bold">
                                        AES-256
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 sm:p-8 rounded-[1.5rem] sm:rounded-3xl bg-white border border-slate-100 shadow-sm relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-5 group-hover:scale-110 transition-transform">
                                    <span className="text-4xl sm:text-6xl text-slate-900">🛡️</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">Firewall Protection</h3>
                                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                                    A visual frontend for the Uncomplicated Firewall (UFW). Instantly open or close ports, limit SSH access, and monitor traffic flow.
                                </p>
                                <button className="text-[10px] sm:text-xs font-bold text-red-600 hover:underline">VIEW FIREWALL LOGS →</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
