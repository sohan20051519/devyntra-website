import React from 'react';

export default function Features() {
  const features = [
    {
      title: "Guided CI/CD Pipelines",
      desc: "Build, test, and deploy with a drag-and-drop editor. No YAML files to edit, no scripts to debug manually.",
      icon: "🏗️",
      span: "md:col-span-2"
    },
    {
      title: "Sandbox Mode",
      desc: "Test your entire pipeline execution locally before touching any server. Perfect for development.",
      icon: "🧪",
      span: "md:col-span-1"
    },
    {
      title: "Private Repo Support",
      desc: "Seamless authentication with SSH keys and Personal Access Tokens for private Git repositories.",
      icon: "🔐",
      span: "md:col-span-1"
    },
    {
      title: "Guided Server Fleet",
      desc: "Organize your servers into a managed fleet and deploy to multiple targets with one click.",
      icon: "🚢",
      span: "md:col-span-2"
    }
  ];

  return (
    <section className="py-10 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="mb-8 sm:mb-12 reveal-on-scroll px-2 sm:px-0 text-center sm:text-left">
        <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold mb-4 text-slate-900 tracking-tight leading-tight">
          Manage it all <br className="sm:hidden" />by UI and AI.
        </h2>
        <p className="text-slate-500 text-[13px] sm:text-base max-w-xl mx-auto sm:mx-0 leading-relaxed px-2 sm:px-0">
          Zero commands required. Powerful server management that's easy to use, even for beginners.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 xs:gap-4 sm:gap-6">
        {features.map((f, i) => (
          <div key={i} className={`reveal-on-scroll bg-white border border-slate-200 p-4 xs:p-5 sm:p-8 rounded-xl xs:rounded-2xl sm:rounded-3xl group hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 ${i === 0 || i === 3 ? 'col-span-2' : 'col-span-1'} ${f.span}`}>
            <div className="text-2xl xs:text-3xl sm:text-4xl mb-3 xs:mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 inline-block">{f.icon}</div>
            <h3 className="text-sm xs:text-base sm:text-2xl font-bold mb-2 xs:mb-3 sm:mb-4 text-slate-900 tracking-tight leading-tight">{f.title}</h3>
            <p className="text-[10px] xs:text-[12px] sm:text-sm md:text-base text-slate-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}