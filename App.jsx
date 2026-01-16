import React, { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import TerminalSection from './components/TerminalSection.jsx';
import AppManagementSection from './components/AppManagementSection.jsx';
import StorageSection from './components/StorageSection.jsx';
import SecuritySection from './components/SecuritySection.jsx';
import ScheduleSection from './components/ScheduleSection.jsx';
import FileExplorerSection from './components/FileExplorerSection.jsx';
import AdminSection from './components/AdminSection.jsx';
import DevAISection from './components/DevAISection.jsx';
import InstallationSection from './components/InstallationSection.jsx';
import CICDSection from './components/CICDSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen mesh-gradient overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <TerminalSection />
        <AppManagementSection />
        <CICDSection />
        <StorageSection />
        <SecuritySection />
        <ScheduleSection />
        <FileExplorerSection />
        <AdminSection />
        <DevAISection />
        <InstallationSection />
      </main>
      <Footer />
    </div>
  );
}