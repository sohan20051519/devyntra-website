import React from 'react';

export default function FileExplorerSection() {
  return (
    <section className="py-10 sm:py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 reveal-on-scroll px-2">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black mb-6 tracking-tighter text-slate-900 leading-tight">Manage all files <br className="sm:hidden" />by UI and AI.</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed px-2 sm:px-0">
            Zero commands required. Upload, download, and edit your server files with a powerful AI and a familiar folder view—<strong>no terminal work needed.</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 xs:gap-4 sm:gap-8 reveal-on-scroll">
          {[
            { icon: '📁', title: 'Easy Transfers', desc: 'Drag and drop files in seconds.' },
            { icon: '📝', title: 'Visual Editor', desc: 'Edit server code with a visual IDE.' },
            { icon: '🔒', title: 'Permissions', desc: 'Change access rights with a simple click.' }
          ].map((item, i) => (
            <div key={i} className={`bg-white p-4 xs:p-6 sm:p-8 rounded-xl xs:rounded-[1.5rem] sm:rounded-[2rem] border border-slate-200 hover:shadow-xl transition-all group ${i === 2 ? 'col-span-2 md:col-span-1' : 'col-span-1'}`}>
              <div className="text-2xl xs:text-3xl mb-3 xs:mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">{item.icon}</div>
              <h3 className="text-sm xs:text-base sm:text-xl font-bold mb-2 xs:mb-3 text-slate-900 tracking-tight leading-tight">{item.title}</h3>
              <p className="text-[10px] xs:text-[12px] sm:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 reveal-on-scroll bg-white rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col lg:flex-row min-h-[400px]">
            <div className="w-full lg:w-1/4 bg-slate-50 border-b lg:border-r border-slate-100 p-6">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Favorites</div>
              <ul className="grid grid-cols-2 lg:grid-cols-1 gap-4 text-xs sm:text-sm font-medium">
                <li className="flex items-center gap-2 text-blue-600"><span className="opacity-50">/</span> var/www/html</li>
                <li className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"><span className="opacity-50">/</span> etc/nginx</li>
                <li className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"><span className="opacity-50">/</span> home/deploy</li>
              </ul>
            </div>
            <div className="flex-1 p-5 sm:p-8 overflow-x-auto">
              <div className="flex items-center justify-between mb-8 min-w-[350px]">
                <div className="flex items-center gap-3 sm:gap-4">
                  <button className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors text-slate-600 font-bold text-xs sm:text-sm">←</button>
                  <span className="text-[10px] sm:text-sm font-mono text-slate-500 truncate max-w-[150px] sm:max-w-none">/var/www/html/app-v2/</span>
                </div>
                <button className="px-4 py-2 sm:px-5 sm:py-2.5 bg-blue-600 text-white text-[10px] sm:text-xs font-bold rounded-full shadow-lg shadow-blue-600/20 active:scale-95 transition-all">Upload</button>
              </div>
              <div className="space-y-1 min-w-[350px]">
                {[
                  { name: 'public', type: 'folder', size: '--', date: '2 m ago' },
                  { name: 'src', type: 'folder', size: '--', date: '1 h ago' },
                  { name: 'package.json', type: 'file', size: '1.2 KB', date: 'Jan 12' },
                  { name: 'vite.config.js', type: 'file', size: '450 B', date: 'Jan 10' },
                  { name: '.env', type: 'file', size: '120 B', date: 'Jan 13' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <span className="text-base sm:text-lg">{item.type === 'folder' ? '📂' : '📄'}</span>
                      <span className="text-[13px] sm:text-sm font-medium text-slate-700 group-hover:text-slate-900">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-6 sm:gap-8 text-[11px] sm:text-xs text-slate-400">
                      <span>{item.size}</span>
                      <span className="w-16 sm:w-24 text-right">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}