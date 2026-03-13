import { ProjectCard } from './ProjectCard';
import ancoraImg from '../assets/ancora.jpg';
import estiloImg from '../assets/estilo.jpg';
import fmImg from '../assets/fm.jpg';
import metalImg from '../assets/metal.jpg';

const projectsData = [
  {
    title: 'Metal Flash',
    description: 'Soluções em metalurgia industrial. Uma landing page institucional desenvolvida para destacar os serviços focado em conversão.',
    image: metalImg,
    tags: ['React', 'Metalurgia Industrial'],
    liveUrl: 'https://metaldiggx.vercel.app',
    githubUrl: '',
  },
  {
    title: 'ESTILO Cortinas e Persianas',
    description: 'Cortinas e persianas sob medida que unem alta costura e design funcional. Fabricação própria e instalação premium. A moldura perfeita para sua luz natural.',
    image: estiloImg,
    tags: ['React', 'Design de Interiores'],
    liveUrl: 'https://estilowb.vercel.app',
    githubUrl: '',
  },
  {
    title: 'Âncora Pet Shop',
    description: 'Banho, tosa, veterinário e produtos de qualidade para seu melhor amigo. Tudo em um só lugar, com profissionais apaixonados por animais.',
    image: ancoraImg,
    tags: ['React', 'Pet Shop', 'Veterinário'],
    liveUrl: 'https://ancoraps.vercel.app',
    githubUrl: '',
  },
  {
    title: 'Fabiana Meller | Estratégia B2G',
    description: 'Estratégia B2G com foco em redução de riscos e estruturação de caminhos sustentáveis. Consultoria especializada em vendas governamentais.',
    image: fmImg,
    tags: ['React', 'B2G', 'Consultoria'],
    liveUrl: 'https://fmdiggx.vercel.app',
    githubUrl: '',
  },
];

export function ProjectsGrid() {
  return (
    <section id="projects" className="py-24 bg-dark/50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projetos <span className="text-primary">Recentes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl font-light">
            Uma seleção de trabalhos que combinam design sofisticado, 
            tecnologia de ponta e resultados tangíveis.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
