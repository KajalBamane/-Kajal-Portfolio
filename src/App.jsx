import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ResumeSection from './components/ResumeSection';
import Skills from './components/Skills';
import Toast from './components/Toast';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const { resumeUrl, resumeFileName } = PORTFOLIO_DATA.profile;

    try {
      const response = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = resumeFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall through to helpful placeholder notice when PDF is not yet added
    }

    showToast(
      `Resume PDF placeholder: place your file at public/resume/${resumeFileName} to enable one-click download.`
    );
  }, [showToast]);

  return (
    <div className="app-shell">
      <div className="bg-grid-overlay" aria-hidden="true" />
      <Navbar onDownloadResume={handleDownloadResume} />

      <main className="main-content">
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects onPlaceholderAction={showToast} />
        <Experience />
        <Certifications />
        <ResumeSection onDownloadResume={handleDownloadResume} />
        <Contact onPlaceholderAction={showToast} />
      </main>

      <Footer />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
