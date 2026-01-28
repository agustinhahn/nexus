import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import ContactFooter from './components/ContactFooter';
import FloatingWidgets from './components/FloatingWidgets';
import AboutSections from './components/AboutSections';
import InfrastructurePage from './pages/Infrastructure';
import SoftwarePage from './pages/Software';
import MonitoringPage from './pages/Monitoring';

// Wrapper to handle hash persistence when switching routes if needed, 
// or simple scroll to top on route change
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

const Home = () => (
    <>
        <Hero />
        <Services />
        
        {/* About Sections ID Wrapper for Anchor Links */}
        <div id="about">
            <AboutSections />
        </div>
    </>
);

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cursor = document.getElementById('glow-cursor');
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-nexus-dark text-slate-200">
          <div 
            id="glow-cursor" 
            className="fixed w-96 h-96 bg-nexus-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 hidden md:block transition-transform duration-100 ease-out"
          />

          <Navbar />
          
          <main>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/infraestructura" element={<InfrastructurePage />} />
                <Route path="/software" element={<SoftwarePage />} />
                <Route path="/monitoreo" element={<MonitoringPage />} />
            </Routes>
          </main>
          
          <ContactFooter />
          <FloatingWidgets />
        </div>
    </Router>
  );
}

export default App;
