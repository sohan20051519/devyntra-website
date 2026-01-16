import React from 'react';

export default function EngineSection() {
  return (
    <section className="py-24 px-6 bg-slate-50/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="reveal-on-scroll">
          <div className="inline-block px-3 py-1 rounded-full bg-slate-200 border border-slate-300 text-slate-600 text-[10px] font-bold mb-6 tracking-widest uppercase">
            How it works
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-slate-900">
            A smarter way to talk to your server.
          </h2>
          <p className="text-slate-500 text-lg mb-8 leading-relaxed">
            Devyntra doesn't just send commands. It constantly checks your server's health and processes data in the background to keep everything running smoothly.
          </p>

          <ul className="space-y-4">
            {[
              "Live health checks",
              "Automatic file extraction",
              "Direct and secure connection",
              "Fast desktop tech"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal-on-scroll">
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="text-xs font-mono text-slate-400">ssh-client.js — Devyntra Core</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                <div className="w-2 h-2 rounded-full bg-slate-200"></div>
              </div>
            </div>
            <pre className="p-8 text-sm md:text-base mono overflow-x-auto bg-slate-900">
              <code className="text-blue-400">
                {`async function checkHealth(node) {
  // Double-sampled CPU calculation
  const CPU_CMD = "top -bn2 -d 0.5 | awk '/Cpu(s)/{print $2+$4}'";
  
  const stats = await ssh.exec(CPU_CMD);
  return parseMetrics(stats.stdout);
}

async function smartUnzip(path, target) {
  // Atomic extraction logic
  return await ssh.exec(\`mkdir -p "\${target}" && unzip -o "\${path}" -d "\${target}"\`);
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}