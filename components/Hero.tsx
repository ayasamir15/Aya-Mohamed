
import React from 'react';

interface HeroProps {
  name: string;
  title: string;
  email: string;
}

const Hero: React.FC<HeroProps> = ({ name, title, email }) => {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center items-center text-center py-20">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in-up">
        {name}
      </h1>
      <p className="text-xl md:text-2xl text-light/80 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {title}
      </p>
      <a
        href={`mailto:${email}`}
        className="bg-highlight text-white font-semibold py-3 px-8 rounded-full hover:bg-red-500 transition-all duration-300 transform hover:scale-105 animate-fade-in-up"
        style={{ animationDelay: '0.4s' }}
      >
        Get In Touch
      </a>
    </section>
  );
};

export default Hero;
