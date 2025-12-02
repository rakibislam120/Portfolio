import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { label: 'Home', target: '#home' },
    { label: 'About', target: '#about' },
    { label: 'Projects', target: '#projects' },
    { label: 'Contact', target: '#contact' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Brand Information */}
          <div className="mb-4 md:mb-0">
            <p className="text-lg font-bold">
              Rakibul Islam
            </p>
            <p className="text-gray-400">
              Full Stack Developer
            </p>
          </div>
          
          {/* Navigation Links */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            {footerLinks.map((link, index) => (
              <a 
                key={index} 
                href={link.target} 
                className="text-gray-400 hover:text-white transition duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
          
          {/* Back to Top Button */}
          <button
            onClick={handleScrollToTop}
            className="inline-flex items-center justify-center p-2 rounded-full bg-primary hover:bg-secondary transition duration-300"
          >
            <ArrowUp size={20} />
          </button>
        </div>
        
        {/* Footer Bottom Section */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-gray-400 flex items-center justify-center">
            Made with <Heart className="mx-1" size={16} fill="currentColor" /> by rakibul • © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;