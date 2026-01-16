import React from 'react';

export default function StorageSection() {
    const drives = [
        { name: '/dev/vda', size: '40GB', mount: '/', used: '64%', type: 'SSD' },
        { name: '/dev/vdb', size: '100GB', mount: '/mnt/data', used: '12%', type: 'Block Storage' },
    ];

    return (
        <section className="py-10 sm:py-20 px-4 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10 sm:mb-16 reveal-on-scroll px-2 sm:px-0">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[9px] sm:text-[10px] font-bold mb-6 uppercase tracking-widest">
                        Storage & Volumes
                    </div>
                    <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        Visual Disk Mounting <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">No fstab required.</span>
                    </h2>
                    <p className="text-[15px] sm:text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                        Identify unmounted block devices and attach them instantly through the UI. Devyntra manages the entire process—<strong>no fstab commands or terminal work required.</strong>
                    </p>
                </div>

                {/* Simulation Diagram */}
                <div className="max-w-4xl mx-auto reveal-on-scroll relative">
                    <div className="absolute -inset-4 bg-blue-600/5 blur-3xl rounded-full opacity-50"></div>
                    <div className="relative bg-slate-900 rounded-2xl sm:rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden shadow-blue-900/10">
                        <div className="flex items-center justify-between px-5 sm:px-8 py-4 sm:py-6 border-b border-slate-800 bg-slate-900/50">
                            <div className="flex items-center gap-2 sm:gap-3">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                                </div>
                                <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest ml-1 sm:ml-2">Disk Management</div>
                            </div>
                            <button className="px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg bg-blue-600 text-white text-[9px] sm:text-[10px] font-bold hover:bg-blue-500 transition-all active:scale-95">REFRESH</button>
                        </div>

                        <div className="p-4 sm:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                                {/* Left Side: Mounted */}
                                <div className="space-y-4">
                                    <div className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">Active Mounts</div>
                                    {drives.map((drive, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 group hover:border-blue-500/50 transition-all">
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm">💾</div>
                                                    <div>
                                                        <div className="text-xs font-bold text-white uppercase">{drive.name}</div>
                                                        <div className="text-[9px] text-slate-500 font-mono tracking-tight">{drive.type} • {drive.size}</div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-[8px] font-bold text-slate-500 uppercase tracking-tight">Mount</div>
                                                    <div className="text-[9px] sm:text-[10px] font-mono text-blue-400">{drive.mount}</div>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5">
                                                <div className="flex justify-between items-center text-[8px] font-bold uppercase">
                                                    <span className="text-slate-500">Usage</span>
                                                    <span className="text-white">{drive.used} filled</span>
                                                </div>
                                                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500" style={{ width: drive.used }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Right Side: Unmounted Simulation */}
                                <div className="space-y-4">
                                    <div className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-1">New Devices Detected</div>
                                    <div className="p-4 rounded-xl bg-blue-600/5 border border-blue-500/20 relative group">
                                        <div className="absolute top-2 right-2">
                                            <span className="flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-lg">�</div>
                                            <div>
                                                <div className="text-xs font-bold text-white uppercase">/dev/vdc</div>
                                                <div className="text-[9px] text-blue-400 font-bold uppercase tracking-tight">50GB Block Device</div>
                                            </div>
                                        </div>
                                        <button className="w-full py-2.5 rounded-lg bg-white text-slate-900 text-[10px] font-bold hover:bg-blue-50 transition-all shadow-xl shadow-white/5 active:scale-95">
                                            Mount Volume
                                        </button>
                                        <div className="text-center mt-2">
                                            <span className="text-[7px] text-slate-500 uppercase font-black tracking-widest italic leading-none">Safe to format</span>
                                        </div>
                                    </div>

                                    <div className="border border-dashed border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-center opacity-30 sm:mt-8">
                                        <div className="text-2xl mb-2">🔌</div>
                                        <div className="text-[9px] font-bold text-slate-500 uppercase">Probing Fleet for disks...</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: 'Auto-Refresh Scanning', desc: 'Scan for new volumes instantly as soon as they are attached.', icon: '🔍' },
                        { title: 'Visual Mount Points', desc: 'Securely mount drives to custom paths with a guided interface.', icon: '🎯' },
                        { title: 'Partition Insights', desc: 'Monitor partition space and block device health visually.', icon: '📊' }
                    ].map((item, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                            <h4 className="font-bold text-slate-900 mb-2 text-sm sm:text-base leading-tight tracking-tight">{item.title}</h4>
                            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
