import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { Skills } from './components/Skills';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dark text-white selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ProjectsGrid />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
