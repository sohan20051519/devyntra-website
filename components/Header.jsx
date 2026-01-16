import React, { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed left-0 w-full z-50 transition-all duration-500 ${isScrolled
      ? 'top-0 md:top-4 px-0 md:px-6'
      : 'top-0 px-0'
      }`}>
      <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 ${isScrolled
        ? 'h-16 px-4 md:px-6 md:rounded-2xl border-b md:border border-blue-500/20 bg-white/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(37,99,235,0.12)] ring-1 ring-blue-500/5'
        : 'h-20 md:h-24 px-4 md:px-6 border-b border-transparent bg-transparent'
        }`}>
        <div className="flex items-center gap-2">
          <img
            src="https://xnlmfbnwyqxownvhsqoz.supabase.co/storage/v1/object/public/files/cropped_circle_image.png"
            alt="Devyntra Logo"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full shadow-lg object-contain bg-white"
          />
          <span className="text-lg md:text-xl font-bold tracking-tight text-slate-900">Devyntra</span>
        </div>

        <div className="flex items-center gap-4">
          <button className={`text-xs md:text-sm font-bold transition-all active:scale-95 shadow-lg rounded-full ${isScrolled
            ? 'bg-blue-600 text-white px-4 md:px-5 py-2 hover:bg-blue-700 shadow-blue-200'
            : 'bg-slate-900 text-white px-5 md:px-6 py-2 md:py-2.5 hover:bg-slate-800 shadow-slate-200'
            }`}>
            Download App
          </button>
        </div>
      </div>
    </nav>
  );
}