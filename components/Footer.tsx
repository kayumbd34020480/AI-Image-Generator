import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 mt-12 py-4 border-t border-gray-700/50">
      <div className="container mx-auto px-4 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} AI Image Generator. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
