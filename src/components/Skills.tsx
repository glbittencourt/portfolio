import { motion } from 'framer-motion';

const skills = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'shadcn/ui', category: 'Styling' },
  { name: 'Framer Motion', category: 'Animation' },
  { name: 'UI/UX Design', category: 'Design' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'IA Prompt Eng', category: 'Other' },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Stack <span className="text-primary">Tecnológico</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto font-light"
          >
            Ferramentas e tecnologias que utilizo diariamente para criar 
            produtos digitais excepcionais.
          </motion.p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                transition: { delay: index * 0.05, type: 'spring', stiffness: 200 }
              }}
              viewport={{ once: true }}
              className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center cursor-default transition-all duration-150 ease-in-out hover:bg-primary/20 hover:border-primary/60 hover:scale-105 hover:-translate-y-1"
            >
              <span className="text-lg font-medium text-gray-200">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
