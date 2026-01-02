import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface StickyCTAProps {
  scrollToOrder: () => void;
}

const StickyCTA: React.FC<StickyCTAProps> = ({ scrollToOrder }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (approx 500px)
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-2xl z-50 md:hidden animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-xs text-red-600 font-bold uppercase">Low Stock</p>
          <p className="font-bold text-gray-900">Lavender Essence</p>
        </div>
        <button 
          onClick={scrollToOrder}
          className="bg-purple-700 text-white px-6 py-3 rounded-lg font-bold shadow-md active:bg-purple-800 flex items-center gap-2"
        >
          Order Now
        </button>
      </div>
    </div>
  );
};

export default StickyCTA;