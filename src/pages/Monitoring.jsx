import { motion } from 'framer-motion';
import { ArrowLeft, Eye, ShieldCheck, Network, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const MonitoringPage = () => {
    const ServiceItem = ({ icon, title, desc }) => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-nexus-card border border-white/5 hover:border-nexus-accent/30 transition-all duration-300"
        >
            <div className="mb-4 text-nexus-accent">{icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-nexus-dark pt-24 pb-12">
            <div className="container mx-auto px-6">
                <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8">
                    <ArrowLeft size={20} /> Volver al inicio
                </Link>

                <div className="text-center mb-16">
                     <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                     >
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                            Monitoreo y <span className="text-nexus-accent">Consultoría</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-400">
                           Visibilidad total sobre tus activos digitales. Anticipate a las fallas y optimiza tu infraestructura con datos reales.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    <ServiceItem 
                         icon={<Eye size={32} />}
                         title="Zabbix (Monitoreo Proactivo)"
                         desc="Implementación de servidores Zabbix para monitoreo 24/7 de redes, servidores y aplicaciones. Alertas en tiempo real."
                     />
                    <ServiceItem 
                         icon={<ShieldCheck size={32} />}
                         title="Seguridad CCTV/IP"
                         desc="Integración de sistemas de videovigilancia IP con acceso remoto seguro y almacenamiento optimizado."
                     />
                    <ServiceItem 
                         icon={<Network size={32} />}
                         title="Consultoría Estratégica"
                         desc="Asesoramiento experto para la toma de decisiones tecnológicas. Planificación de crecimiento y actualizaciones."
                     />
                    <ServiceItem 
                         icon={<Database size={32} />}
                         title="Auditoría de Sistemas"
                         desc="Análisis profundo de seguridad, performance y configuración de infraestructuras existentes."
                     />
                </div>
            </div>
        </div>
    );
};

export default MonitoringPage;
