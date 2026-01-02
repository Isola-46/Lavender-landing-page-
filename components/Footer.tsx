import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <div className="bg-gray-900 text-gray-400 py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center gap-8 mb-8">
          <a href="#" className="hover:text-white transition"><Instagram className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition"><Facebook className="w-6 h-6" /></a>
          <a href="#" className="hover:text-white transition"><MessageCircle className="w-6 h-6" /></a>
        </div>
        
        <p className="text-sm mb-4">Follow us for exclusive discounts, self-care tips, and new arrivals.</p>
        <div className="w-12 h-0.5 bg-gray-700 mx-auto mb-4"></div>
        <p className="text-xs">&copy; {new Date().getFullYear()} Happy Bath Nigeria. All rights reserved.</p>
        <p className="text-xs mt-2 text-gray-600">This site is not part of the Facebook website or Facebook Inc. Additionally, this site is not endorsed by Facebook in any way.</p>
      </div>
    </div>
  );
};

export default Footer;