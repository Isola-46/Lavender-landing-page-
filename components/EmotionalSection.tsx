import React from 'react';

const EmotionalSection: React.FC = () => {
  return (
    <div className="relative py-20 bg-purple-900 text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Long Day? Let Your Shower Do the Healing.</h2>
          
          <div className="space-y-6 text-lg md:text-xl text-purple-100 leading-relaxed">
            <p>
              After traffic, work stress, and the daily hustle — you deserve calm.
            </p>
            <p>
              You carry the weight of the world all day. Your shower shouldn't just be about getting clean; it should be about letting go.
            </p>
            <p className="font-semibold text-white">
              One shower with Lavender Essence Body Wash helps you relax, reset, and feel refreshed again.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmotionalSection;