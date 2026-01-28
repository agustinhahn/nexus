import { motion } from 'framer-motion';
import { ArrowLeft, Globe, Database, Cpu, Code, Server } from 'lucide-react';
import { Link } from 'react-router-dom';

const SoftwarePage = () => {
    const ServiceItem = ({ icon, title, desc }) => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-nexus-card border border-white/5 hover:border-nexus-secondary/30 transition-all duration-300"
        >
            <div className="mb-4 text-nexus-secondary">{icon}</div>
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
                            Software y <span className="text-nexus-secondary">Soluciones Web</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-400">
                           Transformación digital con código limpio y arquitecturas modernas. Desde la web corporativa hasta el backend más complejo.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ServiceItem 
                         icon={<Globe size={32} />}
                         title="Sitios React/JS y WordPress"
                         desc="Desarrollo frontend de alto impacto visual y rendimiento. CMS personalizados o headless."
                     />
                    <ServiceItem 
                         icon={<Database size={32} />}
                         title="Backend Independiente"
                         desc="APIs RESTful y GraphQL escalables. Lógica de negocio robusta separada del frontend para máxima flexibilidad."
                     />
                    <ServiceItem 
                         icon={<Cpu size={32} />}
                         title="Automatización (Scripts)"
                         desc="Bscripts en Python/Bash para automatizar tareas repetitivas, backups y procesamiento de datos."
                     />
                    <ServiceItem 
                         icon={<Code size={32} />}
                         title="Software a Medida"
                         desc="Soluciones integrales desarrolladas desde cero para resolver problemas específicos de tú negocio."
                     />
                    <ServiceItem 
                         icon={<Server size={32} />}
                         title="Gestión VPS/Hosting"
                         desc="Administración de servidores Linux, despliegue continuo (CI/CD) y optimización de recursos en la nube."
                     />
                </div>
            </div>
        </div>
    );
};

export default SoftwarePage;
