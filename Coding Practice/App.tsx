
import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Work from './components/Work';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="skills" className="py-20">
          <Skills />
        </section>
        <section id="work" className="py-20 bg-zinc-900/30">
          <Work />
        </section>
        <section id="testimonials" className="py-20">
          <Testimonials />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
