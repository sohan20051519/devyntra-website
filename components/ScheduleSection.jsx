import React from 'react';

export default function ScheduleSection() {
    const jobs = [
        { name: 'Database Backup', schedule: '0 0 * * *', nextRun: '12h 42m', lastStatus: 'Success' },
        { name: 'Clear Temporary Files', schedule: '*/30 * * * *', nextRun: '4m', lastStatus: 'Success' },
        { name: 'Analytics Sync', schedule: '@daily', nextRun: '8h 20m', lastStatus: 'Success' }
    ];

    return (
        <section className="py-10 sm:py-24 px-4 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <div className="reveal-on-scroll px-2 sm:px-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-[9px] sm:text-[10px] font-bold mb-6 uppercase tracking-widest">
                            Automated Operations
                        </div>
                        <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                            Persistent Operations. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">Background tasks, simplified.</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 mb-8 sm:mb-10 leading-relaxed px-2 sm:px-0">
                            Automate background tasks entirely through the UI and AI. Devyntra ensures your services persist with <strong>zero manual commands or crontab editing required.</strong>
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <div className="p-5 rounded-2xl bg-orange-50/50 border border-orange-100">
                                <div className="text-orange-600 font-bold mb-1 text-sm sm:text-base">Auto-Linger Tech</div>
                                <div className="text-xs sm:text-sm text-slate-500 leading-relaxed">Automatically enables systemd linger so background services persist.</div>
                            </div>
                            <div className="p-5 rounded-2xl bg-orange-50/50 border border-orange-100">
                                <div className="text-orange-600 font-bold mb-1 text-sm sm:text-base">Session Resilience</div>
                                <div className="text-xs sm:text-sm text-slate-500 leading-relaxed">Background tasks keep running even if the desktop app is closed.</div>
                            </div>
                        </div>
                    </div>

                    <div className="reveal-on-scroll px-2 sm:px-0">
                        <div className="relative bg-slate-50 rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-8 border border-slate-200 shadow-xl">
                            <div className="flex items-center justify-between mb-8 px-1">
                                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-none">Processes</h3>
                                <span className="text-[8px] sm:text-[10px] font-black text-white px-2 py-1 rounded bg-orange-500 uppercase leading-none">AUTO-LINGER</span>
                            </div>

                            <div className="space-y-3 sm:space-y-4">
                                {jobs.map((job, i) => (
                                    <div key={i} className="p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                                        <div className="flex items-center justify-between gap-3 sm:gap-4">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-lg group-hover:rotate-12 transition-transform">
                                                    ⚙️
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-900 text-[13px] sm:text-sm tracking-tight">{job.name}</div>
                                                    <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 leading-none">PERSISTENT</div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">NEXT</div>
                                                <div className="text-[11px] sm:text-xs font-bold text-orange-600 leading-none">{job.nextRun}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex justify-center">
                                <button className="w-full sm:w-auto px-8 py-3 rounded-xl bg-slate-900 text-white text-[10px] sm:text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                                    CREATE NEW TASK
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
