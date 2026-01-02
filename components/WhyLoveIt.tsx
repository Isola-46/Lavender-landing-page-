import React from 'react';
import { Sparkles, Droplets, Smile, Crown } from 'lucide-react';

const WhyLoveIt: React.FC = () => {
  const features = [
    {
      icon: <Smile className="w-8 h-8 text-purple-600" />,
      title: "Stress Relief",
      desc: "Calming lavender scent that relaxes your mind instantly.",
      bg: "bg-purple-50"
    },
    {
      icon: <Droplets className="w-8 h-8 text-blue-500" />,
      title: "Deep Hydration",
      desc: "Cleans without drying. Leaves skin soft and supple.",
      bg: "bg-blue-50"
    },
    {
      icon: <Sparkles className="w-8 h-8 text-pink-500" />,
      title: "Long Lasting",
      desc: "Smell fresh and elegant all day long.",
      bg: "bg-pink-50"
    },
    {
      icon: <Crown className="w-8 h-8 text-yellow-500" />,
      title: "Premium Quality",
      desc: "Spa-grade ingredients for a luxury bath.",
      bg: "bg-yellow-50"
    }
  ];

  return (
    <div id="benefits" className="py-20 bg-white relative">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Why everyone loves <br/> <span className="text-purple-600">Happy Bath Lavender</span>
            </h2>
            <p className="text-gray-500 text-lg">
              It's not just a body wash. It's your daily therapy session.
            </p>
          </div>
          <button className="hidden md:block bg-gray-100 hover:bg-gray-200 text-gray-900 px-8 py-3 rounded-full font-bold transition">
            See Reviews
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-purple-100 hover:-translate-y-2 transition-all duration-300">
              <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyLoveIt;