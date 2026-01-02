import React from 'react';
import { Clock } from 'lucide-react';

const UrgencyBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Clock className="w-6 h-6 animate-pulse" />
          <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wide">Hurry! Today’s Stock Is Almost Gone</h2>
        </div>
        <p className="text-orange-100 text-sm md:text-base max-w-2xl mx-auto">
          This lavender variant sells out fast. Once today’s batch is gone, restock may take weeks.
        </p>
      </div>
    </div>
  );
};

export default UrgencyBanner;