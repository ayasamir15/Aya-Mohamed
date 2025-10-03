
import React from 'react';
import type { SocialLink } from '../types';

interface ContactProps {
  email: string;
  socials: SocialLink[];
}

const Contact: React.FC<ContactProps> = ({ email, socials }) => {
  return (
    <section id="contact" className="py-20 text-center animate-on-scroll">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Create Together</h2>
      <p className="text-light/70 max-w-2xl mx-auto mb-8">
        I'm currently available for freelance projects and collaborations. If you have an exciting idea, let's talk!
      </p>
      <a
        href={`mailto:${email}`}
        className="text-highlight text-lg md:text-xl font-semibold hover:underline"
      >
        {email}
      </a>
      <div className="flex justify-center space-x-6 mt-8">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-light/80 hover:text-highlight transition-colors duration-300"
            aria-label={social.name}
          >
            <div className="transform scale-125">{social.icon}</div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
