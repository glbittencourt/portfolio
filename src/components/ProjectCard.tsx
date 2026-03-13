import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    image: string;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
  };
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/50 transition-colors duration-300"
    >
      <div className="relative h-48 sm:h-60 overflow-hidden">
        <div className="absolute inset-0 bg-dark/20 z-10 group-hover:bg-transparent transition-colors duration-300" />
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          loading="lazy"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 mb-6 line-clamp-2 md:line-clamp-3 leading-relaxed font-light">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center gap-4 pt-4 border-t border-white/10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors"
              aria-label={`View live site for ${project.title}`}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
              aria-label={`View source code for ${project.title}`}
            >
              <Github size={16} /> Repositório
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
