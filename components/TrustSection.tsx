import React from 'react';
import { ShieldCheck, Users, Heart } from 'lucide-react';

const TrustSection: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-b border-gray-100 pb-12">
          {[
            { icon: <ShieldCheck className="w-6 h-6" />, text: "Dermatologically Tested" },
            { icon: <Heart className="w-6 h-6" />, text: "Cruelty Free Formula" },
            { icon: <Users className="w-6 h-6" />, text: "10,000+ Happy Users" }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-gray-500 font-medium">
              <div className="bg-purple-50 p-2 rounded-full text-purple-600">
                {item.icon}
              </div>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustSection;