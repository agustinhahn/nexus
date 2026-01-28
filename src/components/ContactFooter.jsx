import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, Loader2, Linkedin, Twitter, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactFooter = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success', 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    // Placeholder Service ID, Template ID, Public Key - User needs to fill these or we mock it
    // Using a reliable way: if secrets not present, mock success for demo
    // Credenciales de EmailJS
    // El Service ID lo encuentras en la pestaña "Email Services" (ej: service_xxxx)
    const serviceId = 'service_j1bewtk'; 
    const templateId = 'template_csis6ua';
    const publicKey = 'RDXLEmHTKOgiy1TJw';

    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then((result) => {
          setLoading(false);
          setStatus('success');
          form.current.reset();
          setTimeout(() => setStatus(null), 3000);
      }, (error) => {
          console.error('EmailJS Error:', error);
          setLoading(false);
          setStatus('error');
          setTimeout(() => setStatus(null), 3000);
      });
  };

  return (
    <footer id="contact" className="relative bg-[#02050a] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-display font-bold text-white mb-6">Conecta con Nexus</h2>
            <p className="text-slate-400 mb-10 text-lg">
              Estamos listos para transformar tus ideas en soluciones tecnológicas robustas.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-lg bg-nexus-card flex items-center justify-center text-nexus-primary border border-white/5">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-medium hover:text-white transition-colors">agustin.f.hahn@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-slate-300">
                 <div className="w-12 h-12 rounded-lg bg-nexus-card flex items-center justify-center text-nexus-secondary border border-white/5">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Teléfono</p>
                  <p className="font-medium hover:text-white transition-colors">+54 9 3416524078</p>
                </div>
              </div>

               <div className="flex items-center gap-4 text-slate-300">
                 <div className="w-12 h-12 rounded-lg bg-nexus-card flex items-center justify-center text-nexus-accent border border-white/5">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Ubicación</p>
                  <p className="font-medium hover:text-white transition-colors">Rosario, Santa Fe, Argentina</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              {[
                { Icon: Linkedin, url: 'https://www.linkedin.com/in/agustinfhahn/' },
                { Icon: Github, url: 'https://github.com/agustinhahn' },
              ].map(({ Icon, url }, i) => (
                <a 
                  key={i} 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-nexus-primary hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-nexus-card p-8 rounded-2xl border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6">Envianos un mensaje</h3>
            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Nombre</label>
                <input 
                  type="text" 
                  name="user_name"
                  required 
                  className="w-full bg-nexus-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexus-primary transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Email</label>
                <input 
                  type="email" 
                  name="user_email"
                  required 
                  className="w-full bg-nexus-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexus-primary transition-colors"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Mensaje</label>
                <textarea 
                  name="message" 
                  rows="4" 
                  required
                  className="w-full bg-nexus-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-nexus-primary transition-colors resize-none"
                  placeholder="Contanos sobre tu proyecto..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-nexus-primary hover:bg-violet-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                {loading ? 'Enviando...' : 'Enviar Mensaje'}
              </button>

              {status === 'success' && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-400 text-center text-sm mt-2">
                  ¡Mensaje enviado con éxito!
                </motion.p>
              )}
               {status === 'error' && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-center text-sm mt-2">
                  Hubo un error. Intenta nuevamente.
                </motion.p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 text-center text-slate-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Proyecto Nexus. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
