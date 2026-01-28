import { motion } from 'framer-motion';
import { ArrowRight, Wifi } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nexus-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nexus-secondary/10 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
        
        {/* Abstract Grid/Network - Simplified CSS representation */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nexus-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-nexus-secondary"></span>
            </span>
            <span className="text-xs font-medium text-nexus-secondary tracking-wider uppercase">Conectividad Total</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-6">
            Conectamos tu mundo <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary via-nexus-secondary to-nexus-primary bg-[length:200%_auto] animate-gradient">
              hacia el futuro
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed text-balance">
            Soluciones integrales en infraestructura de red, desarrollo de software y ciberseguridad. 
            Potenciamos tu empresa con tecnología de vanguardia.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#services-infra"
              className="group relative px-8 py-4 bg-nexus-primary hover:bg-violet-700 text-white font-bold rounded-lg transition-all duration-300 overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explorar Servicios <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white/10 hover:border-nexus-secondary/50 text-white font-medium rounded-lg hover:bg-white/5 transition-all duration-300"
            >
              Contáctanos
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-10 md:left-20 opacity-20 pointer-events-none"
      >
        <Wifi size={64} className="text-nexus-secondary" />
      </motion.div>
    </section>
  );
};

export default Hero;
