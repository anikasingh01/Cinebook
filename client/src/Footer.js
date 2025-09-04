import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-secondary text-text-secondary py-4 mt-8">
      <div className="px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center space-x-4 mb-2">
          <a href="#" className="hover:text-accent transition duration-300">
            <FaFacebook size={20} />
          </a>
          <a href="#" className="hover:text-accent transition duration-300">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="hover:text-accent transition duration-300">
            <FaInstagram size={20} />
          </a>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} CINEBOOK. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;