import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <main className="bg-zinc-950 min-h-screen relative overflow-hidden z-0">
      
      <div className="absolute inset-0 w-full h-full -z-10 pointer-events-none">
        
        <div className="absolute -top-32 -left-32 w-96 h-96 md:w-150 md:h-150 rounded-full bg-pink-500/30 blur-3xl"></div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 md:w-200 md:h-200 rounded-full bg-violet-600/20 blur-3xl"></div>
        
        <div className="absolute -bottom-32 -right-32 w-96 h-96 md:w-150 md:h-150 rounded-full bg-pink-600/30 blur-3xl"></div>
        
      </div>

      <Hero />
      <Experience />
      <Skills />
      <Footer />
      
    </main>
  );
}

export default App;