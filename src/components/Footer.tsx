import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/10 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-2">
            GeoWeb
          </span>
          <p className="text-gray-500 text-sm">
            Construindo experiências digitais memoráveis.
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://github.com/glbittencourt"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-gray-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/glbittencourt"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-gray-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="mailto:hello@example.com"
            aria-label="Email"
            className="text-gray-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-white/5"
          >
            <Mail size={20} />
          </a>
        </div>

        <div className="text-gray-500 text-sm">
          &copy; {currentYear} GeoWeb. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
