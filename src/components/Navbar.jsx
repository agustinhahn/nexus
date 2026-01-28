import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHash = (hash) => {
    const element = document.getElementById(hash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (href) => {
    if (href.startsWith('#')) {
      if (location.pathname !== '/') {
        // If not home, navigate home then scroll? 
        // Simple approach: just link to /
         window.location.href = '/' + href;
      } else {
        scrollToHash(href.substring(1));
      }
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
<Link to="/" className="flex items-center gap-4 group">
  <div className="relative w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
    {/* Imagen del Logo */}
    <img 
      src="/assets/nexuslogo.png" 
      alt="Nexus Logo" 
      className="w-full h-full object-contain relative z-10"
    />
    
    {/* Efecto de resplandor (Glow) al fondo */}
    <div className="absolute -inset-2 bg-nexus-primary/40 blur-xl rounded-full -z-10 group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
  </div>

  <span className="text-2xl font-display font-bold tracking-tight text-white group-hover:text-nexus-secondary transition-colors">
    NEXUS
  </span>
</Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white relative group">
             Inicio
             <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-nexus-secondary transition-all duration-300 group-hover:w-full" />
          </Link>

          {/* Dropdown Soluciones */}
          <div 
            className="relative group"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button 
                onClick={() => handleNavClick('#services')}
                className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white group-hover:text-nexus-primary transition-colors focus:outline-none"
            >
              Soluciones <ChevronDown size={14} className={`transform transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
               {servicesOpen && (
                 <motion.div
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 5 }} // Faster exit
                   transition={{ duration: 0.2 }}
                   className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 p-2 rounded-xl bg-nexus-card border border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden"
                 >
                   <div className="flex flex-col gap-1">
                     <Link to="/infraestructura" className="block px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
                       Infraestructura
                     </Link>
                     <Link to="/software" className="block px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
                       Software
                     </Link>
                     <Link to="/monitoreo" className="block px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
                       Monitoreo
                     </Link>
                   </div>
                 </motion.div>
               )}
            </AnimatePresence>
          </div>

          <button onClick={() => handleNavClick('#about')} className="text-sm font-medium text-slate-300 hover:text-white relative group">
             Quiénes Somos
             <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-nexus-secondary transition-all duration-300 group-hover:w-full" />
          </button>

          <button onClick={() => handleNavClick('#contact')} className="text-sm font-medium text-slate-300 hover:text-white relative group">
             Contacto
             <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-nexus-secondary transition-all duration-300 group-hover:w-full" />
          </button>

          <button
             onClick={() => handleNavClick('#contact')}
             className="px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-nexus-primary hover:border-nexus-primary transition-all duration-300 text-sm font-semibold shadow-[0_0_15px_rgba(139,92,246,0.2)] hover:shadow-[0_0_20px_rgba(139,92,246,0.6)]"
          >
            Cotizar
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-nexus-dark/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-slate-300 hover:text-nexus-primary">Inicio</Link>
              <div className="pl-4 border-l border-white/10 flex flex-col gap-3">
                 <Link to="/infraestructura" onClick={() => setMobileMenuOpen(false)} className="text-base text-nexus-secondary hover:text-white">Infraestructura</Link>
                 <Link to="/software" onClick={() => setMobileMenuOpen(false)} className="text-base text-nexus-secondary hover:text-white">Software</Link>
                 <Link to="/monitoreo" onClick={() => setMobileMenuOpen(false)} className="text-base text-nexus-secondary hover:text-white">Monitoreo</Link>
              </div>
              <button onClick={() => { handleNavClick('#about'); setMobileMenuOpen(false); }} className="text-left text-lg font-medium text-slate-300 hover:text-nexus-primary">Quiénes Somos</button>
              <button onClick={() => { handleNavClick('#contact'); setMobileMenuOpen(false); }} className="text-left text-lg font-medium text-slate-300 hover:text-nexus-primary">Contacto</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
