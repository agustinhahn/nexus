import { motion } from 'framer-motion';

// Importing images effectively requires moving them to src/assets or public. 
// For this environment, we'll assume they will be placed in /public/assets/
// but for the immediate code we might use the artifact paths if they are accessible via URL or 
// use placeholders if the copy mechanism isn't strictly part of the React build yet.
// Since I can't "move" files easily with write_to_file outside of creating new ones, 
// I will rely on the user confirming these files are in place or using absolute paths if local dev allows, 
// BUT for a web app, they must be in public.
// I'll assume I will instruct the user to move them or I will just write the code assuming they are there 
// and I will try to use the copy command if I had it, but I don't.
// Wait, I can read the files. I'll just use the generated image paths if they are local, 
// but browsers block local file access. 
// **Strategy**: I will ask the user to move the files or I will output the code expecting them in `public/img`.
// For now I will use the paths provided by the generate_image tool. 
// A better way is to move them. I'll try to run a command to move them.

const AboutSections = () => {
  return (
    <>
      {/* Quienes Somos */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/team-bg.png" 
            alt="Equipo Nexus" 
            className="w-full h-full object-cover opacity-20 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-nexus-dark via-nexus-dark/80 to-nexus-dark" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              Quiénes Somos
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed">
              En NEXUS, somos un colectivo de ingenieros, desarrolladores y estrategas apasionados por la conectividad invisible que impulsa el mundo moderno. No solo proveemos infraestructura; construimos los cimientos digitales sobre los que crecen las empresas del futuro. Nuestra obsesión es la estabilidad, la velocidad y la seguridad.
            </p>
          </motion.div>
        </div>
      </section>

      {/* A Dónde Vamos */}
      <section className="relative py-24 overflow-hidden">
         <div className="absolute inset-0 z-0">
          <img 
            src="/assets/vision-bg.png" 
            alt="Visión Futuro" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nexus-dark via-nexus-dark/90 to-nexus-dark/50" />
        </div>

        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-nexus-secondary to-nexus-primary mb-8">
              A Dónde Vamos
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed">
              Nos dirigimos hacia un horizonte donde la tecnología es seamless. Queremos ser el estándar de oro en integración tecnológica en Latinoamérica, democratizando el acceso a infraestructuras de nivel empresarial y soluciones de software que se anticipan a los problemas antes de que ocurran. La conectividad total no es solo una meta, es nuestro destino.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AboutSections;
