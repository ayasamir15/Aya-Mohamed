
import React, { useEffect, useRef } from 'react';
import { PORTFOLIO_DATA } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const animatedSections = useRef<HTMLElement[]>([]);

  useEffect(() => {
    animatedSections.current = Array.from(document.querySelectorAll('.animate-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
    });

    animatedSections.current.forEach(section => {
      observer.observe(section);
    });

    return () => {
      animatedSections.current.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="bg-primary text-light font-sans min-h-screen">
      <Header socials={PORTFOLIO_DATA.socials} />
      <main className="container mx-auto px-6 md:px-12 py-8">
        <Hero name={PORTFOLIO_DATA.name} title={PORTFOLIO_DATA.title} email={PORTFOLIO_DATA.email} />
        <About bio={PORTFOLIO_DATA.bio} />
        <Portfolio projects={PORTFOLIO_DATA.projects} />
        <Skills skills={PORTFOLIO_DATA.skills} />
        <Contact email={PORTFOLIO_DATA.email} socials={PORTFOLIO_DATA.socials} />
      </main>
      <Footer name={PORTFOLIO_DATA.name} />
    </div>
  );
};

export default App;
