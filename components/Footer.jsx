import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 sm:py-20 px-4 sm:px-6 border-t border-slate-100 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 sm:gap-12 mb-12 sm:mb-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <img
                src="https://xnlmfbnwyqxownvhsqoz.supabase.co/storage/v1/object/public/files/cropped_circle_image.png"
                alt="Devyntra Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow-sm object-contain bg-white"
              />
              <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">Devyntra</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-[13px] sm:text-sm">
              <strong>Guided server management</strong> for the next generation of cloud infrastructure. Designed for Zero-Command workflows.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <h4 className="font-bold mb-3 sm:mb-4 text-slate-900 uppercase text-[9px] sm:text-[10px] tracking-widest">Resources</h4>
            <a href="docs.html" className="text-[13px] sm:text-sm text-slate-500 hover:text-blue-600 transition-colors font-medium">
              Documentation
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="text-[8px] sm:text-[10px] text-slate-400 font-medium uppercase tracking-widest leading-relaxed">
            © 2026 Devyntra Software. All rights reserved. <br className="sm:hidden" />Built for modern infrastructure.
          </div>
        </div>
      </div>
    </footer>
  );
}