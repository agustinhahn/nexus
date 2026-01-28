import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Globe, Network, Lock, Server } from 'lucide-react';
import { Link } from 'react-router-dom';

const InfrastructurePage = () => {
    // Reusable item component
    const ServiceItem = ({ icon, title, desc }) => (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-xl bg-nexus-card border border-white/5 hover:border-nexus-primary/30 transition-all duration-300"
        >
            <div className="mb-4 text-nexus-primary">{icon}</div>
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
                            Infraestructura y <span className="text-nexus-primary">Conectividad</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg text-slate-400">
                            La base física y lógica para tu operación. Diseñamos redes que no fallan, priorizando la seguridad y la velocidad.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ServiceItem 
                        icon={<ShieldCheck size={32} />}
                        title="MikroTik Firewall/Failover"
                        desc="Gestión avanzada de tráfico, balanceo de carga y políticas de seguridad perimetral para proteger tu red de intrusiones."
                    />
                     <ServiceItem 
                        icon={<Globe size={32} />}
                        title="Enlaces Ubiquiti PTP/PTMP"
                        desc="Conectividad inalámbrica de largo alcance con hardware de grado carrier. Enlaces punto a punto estables y de alta velocidad."
                    />
                     <ServiceItem 
                        icon={<Network size={32} />}
                        title="Ingeniería de Redes (VLANs)"
                        desc="Segmentación lógica de tráfico para optimizar rendimiento y seguridad. Diseño de arquitecturas escalables."
                    />
                     <ServiceItem 
                        icon={<Lock size={32} />}
                        title="VPNs (L2TP/Wireguard)"
                        desc="Acceso remoto seguro y túneles encriptados entre sucursales. Implementaciones robustas con protocolos modernos."
                    />
                     <ServiceItem 
                        icon={<Server size={32} />}
                        title="Capa Física (Racks/Cables)"
                        desc="Ordenamiento de racks, cableado estructurado certificado y gestión de energía para data centers y cuartos de comunicaciones."
                    />
                </div>
            </div>
        </div>
    );
};

export default InfrastructurePage;
