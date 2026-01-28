import { motion } from 'framer-motion';
import { Network, Code, ShieldCheck, Server, Globe, Lock, Cpu, Database, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 'infra',
      title: 'Infraestructura y Conectividad',
      description: 'Diseño e implementación de redes robustas para máxima disponibilidad.',
      icon: <Network size={40} className="text-nexus-primary" />,
      items: [
        { name: 'MikroTik Firewall/Failover', icon: <ShieldCheck size={16} /> },
        { name: 'Enlaces Ubiquiti PTP/PTMP', icon: <Globe size={16} /> },
        { name: 'Ingeniería de Redes (VLANs)', icon: <Network size={16} /> },
        { name: 'VPNs (L2TP/Wireguard)', icon: <Lock size={16} /> },
        { name: 'Capa Física (Racks/Cables)', icon: <Server size={16} /> },
      ]
    },
    {
      id: 'soft',
      title: 'Software y Soluciones Web',
      description: 'Desarrollo a medida que impulsa la transformación digital.',
      icon: <Code size={40} className="text-nexus-secondary" />,
      items: [
        { name: 'Sitios React/JS y WordPress', icon: <Globe size={16} /> },
        { name: 'Backend independiente', icon: <Database size={16} /> },
        { name: 'Automatización (Scripts)', icon: <Cpu size={16} /> },
        { name: 'Software a medida', icon: <Code size={16} /> },
        { name: 'Gestión VPS/Hosting', icon: <Server size={16} /> },
      ]
    },
    {
      id: 'mon',
      title: 'Monitoreo y Consultoría',
      description: 'Vigilancia proactiva y auditoría de sistemas críticos.',
      icon: <Eye size={40} className="text-nexus-accent" />,
      items: [
        { name: 'Zabbix (Monitoreo proactivo)', icon: <Eye size={16} /> },
        { name: 'Seguridad CCTV/IP', icon: <ShieldCheck size={16} /> },
        { name: 'Consultoría Estratégica', icon: <Network size={16} /> },
        { name: 'Auditoría de sistemas', icon: <Database size={16} /> },
      ]
    }
  ];

  return (
    <section className="py-24 relative bg-nexus-dark" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Nuestros Soluciones
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Arquitectura tecnológica integral diseñada para escalar junto a tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={`services-${service.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-8 rounded-2xl bg-nexus-card border border-white/5 hover:border-nexus-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] overflow-hidden"
            >
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-nexus-primary/5 to-nexus-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="mb-6 p-4 rounded-xl bg-nexus-dark/50 inline-block border border-white/5 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-nexus-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 mb-8 border-b border-white/10 pb-6 group-hover:border-nexus-primary/30 transition-colors">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-slate-300 transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                      <span className="text-nexus-secondary opacity-70">{item.icon}</span>
                      {item.name}
                    </li>
                  ))}
                </ul>

                <Link 
                  to={service.id === 'infra' ? '/infraestructura' : service.id === 'soft' ? '/software' : '/monitoreo'}
                  className="inline-block w-full py-3 text-center rounded-lg bg-white/5 border border-white/10 hover:bg-nexus-primary hover:text-white transition-all duration-300 text-sm font-bold uppercase tracking-wider"
                >
                  Saber Más
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
