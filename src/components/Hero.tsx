import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-16 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[90vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Criando <span className="text-primary selection:bg-primary/20 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">Experiências Web</span> <br className="hidden md:block"/> Inesquecíveis.
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
          Especialista em Sites Institucionais & UI/UX Design com foco em conversão, 
          acessibilidade e performance excepcional.
        </p>
        
        <motion.div 
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 bg-primary hover:bg-emerald-600 text-dark font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Ver Projetos
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#contact"
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold px-8 py-4 rounded-full transition-all duration-300"
          >
            Entre em Contato
          </a>
        </motion.div>

        <motion.div
          className="mt-16 flex gap-6 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[
            { icon: <Github />, href: "https://github.com/glbittencourt", label: "GitHub" },
            { icon: <Linkedin />, href: "https://linkedin.com/in/glbittencourt", label: "LinkedIn" },
            { icon: <Mail />, href: "mailto:hello@example.com", label: "Email" },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              className="text-gray-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5"
            >
              {social.icon}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
