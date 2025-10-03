
import React from 'react';
import type { SocialLink } from '../types';

interface HeaderProps {
  socials: SocialLink[];
}

const Header: React.FC<HeaderProps> = ({ socials }) => {
  return (
    <header className="bg-primary/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-highlight tracking-wider">
          AS
        </a>
        <div className="flex items-center space-x-4">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light hover:text-highlight transition-colors duration-300"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
