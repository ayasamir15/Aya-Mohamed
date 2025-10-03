
import React from 'react';

interface FooterProps {
  name: string;
}

const Footer: React.FC<FooterProps> = ({ name }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary/50 py-6">
      <div className="container mx-auto px-6 md:px-12 text-center text-light/60 text-sm">
        <p>&copy; {currentYear} {name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
