import React from 'react';

interface NavbarProps {
  scrollToOrder: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ scrollToOrder }) => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-6">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-extrabold text-gray-900 tracking-tight">
          Happy<span className="text-purple-600">Bath</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 font-medium text-gray-600">
          <a href="#" className="hover:text-purple-600 transition">Home</a>
          <a href="#benefits" className="hover:text-purple-600 transition">Benefits</a>
          <a href="#how-it-works" className="hover:text-purple-600 transition">How to Use</a>
        </div>

        <button 
          onClick={scrollToOrder}
          className="hidden md:block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-full font-semibold transition shadow-lg shadow-purple-200"
        >
          Order Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;