import React from 'react';

export default function CICDSection() {
    return (
        <section className="py-10 sm:py-24 px-4 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    <div className="reveal-on-scroll px-2 sm:px-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-[9px] sm:text-[10px] font-bold mb-6 uppercase tracking-widest">
                            Pipeline Editor
                        </div>
                        <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight leading-tight">
                            Build Pipelines <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">without writing YAML.</span>
                        </h2>
                        <div className="space-y-5 sm:space-y-6">
                            {[
                                { title: 'Drag & Drop Interface', desc: 'Connect Source, Docker, and Release stages visually.' },
                                { title: 'Local Sandbox Testing', desc: 'Run your pipeline in a local sandbox before deploying.' },
                                { title: 'Automatic Branch Sync', desc: 'Select branches directly from a dropdown with private repo support.' }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-1">
                                        <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-orange-600"></div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 mb-1 text-sm sm:text-base">{item.title}</h4>
                                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative reveal-on-scroll pt-8 lg:pt-0">
                        <div className="absolute -inset-6 bg-gradient-to-tr from-orange-500/10 to-red-500/10 blur-[80px] sm:blur-[100px] rounded-full opacity-50"></div>
                        <div className="relative bg-slate-950 rounded-[1.5rem] sm:rounded-[2.5rem] border border-slate-800 shadow-2xl overflow-hidden p-5 sm:p-8 flex flex-col min-h-[350px] sm:min-h-0">
                            {/* Visual Representation of Pipeline Editor */}
                            <div className="flex items-center justify-between mb-6 sm:mb-8">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-amber-500"></div>
                                    <div className="w-2 h-2 sm:w-3 h-3 rounded-full bg-emerald-500"></div>
                                    <span className="ml-1 sm:ml-2 text-slate-400 font-mono text-[8px] sm:text-xs uppercase tracking-widest">Pipeline Designer</span>
                                </div>
                                <div className="px-2 sm:px-4 py-1 rounded-full bg-orange-600 text-white text-[7px] sm:text-[10px] font-bold">LIVE</div>
                            </div>

                            <div className="flex-1 overflow-x-auto pb-4 sm:pb-0 custom-scrollbar">
                                <div className="flex items-center justify-start sm:justify-center gap-4 min-w-max px-2">
                                    {/* Stage Blocks */}
                                    <div className="w-28 sm:w-32 h-36 sm:h-44 rounded-xl sm:rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center justify-center gap-3 sm:gap-4 shadow-xl flex-shrink-0">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center text-lg sm:text-xl">📦</div>
                                        <div className="text-center">
                                            <div className="text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-tighter">Source</div>
                                            <div className="text-[7px] sm:text-[8px] text-slate-500 font-mono">github.com</div>
                                        </div>
                                    </div>

                                    <div className="w-6 sm:w-8 h-0.5 bg-slate-700 relative flex-shrink-0">
                                        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 sm:w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                                    </div>

                                    <div className="w-28 sm:w-32 h-36 sm:h-44 rounded-xl sm:rounded-2xl bg-slate-900 border-2 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.15)] flex flex-col items-center justify-center gap-3 sm:gap-4 flex-shrink-0">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center text-lg sm:text-xl">🐳</div>
                                        <div className="text-center">
                                            <div className="text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-tighter">Docker</div>
                                            <div className="text-[7px] sm:text-[8px] text-slate-500 font-mono">build</div>
                                        </div>
                                    </div>

                                    <div className="w-6 sm:w-8 h-0.5 bg-slate-700 relative flex-shrink-0">
                                        <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 sm:w-2 h-2 rounded-full bg-slate-700"></div>
                                    </div>

                                    <div className="w-28 sm:w-32 h-36 sm:h-44 rounded-xl sm:rounded-2xl bg-slate-900 border border-slate-700 flex flex-col items-center justify-center gap-3 sm:gap-4 flex-shrink-0">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-purple-500/20 text-purple-500 flex items-center justify-center text-lg sm:text-xl">🚀</div>
                                        <div className="text-center">
                                            <div className="text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-tighter">Deploy</div>
                                            <div className="text-[7px] sm:text-[8px] text-slate-500 font-mono">prod</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sm:hidden text-center mt-2">
                                <span className="text-[8px] text-slate-500 font-bold uppercase tracking-widest animate-pulse opacity-50">← Swipe to view steps →</span>
                            </div>

                            <div className="mt-4 sm:mt-8 p-3 sm:p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                                <div className="flex justify-between items-center text-[8px] sm:text-[10px] text-slate-500 font-mono uppercase mb-2">
                                    <span>Console Output</span>
                                    <span className="text-emerald-500 animate-pulse">Running...</span>
                                </div>
                                <div className="text-[8px] sm:text-[9px] font-mono text-slate-300 space-y-1">
                                    <div className="text-slate-500">[12:44:01] <span className="text-white">fetch</span> origin/main ... ok</div>
                                    <div className="text-slate-500">[12:44:05] <span className="text-white">docker build</span> -t app . ...</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
