
import React from 'react';

interface AboutProps {
  bio: string;
}

const About: React.FC<AboutProps> = ({ bio }) => {
  return (
    <section id="about" className="py-20 animate-on-scroll">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          About Me
        </h2>
        <p className="text-light/80 leading-relaxed">
          {bio}
        </p>
      </div>
    </section>
  );
};

export default About;
