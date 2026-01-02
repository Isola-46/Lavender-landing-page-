import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <div id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple Routine, Amazing Skin</h2>
          <p className="text-gray-500">Three steps to your best bath ever.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { step: "01", title: "Apply", desc: "Pour a small amount onto your sponge or palm." },
            { step: "02", title: "Lather", desc: "Massage gently into a rich, creamy lavender foam." },
            { step: "03", title: "Relax", desc: "Rinse off and feel the stress melt away." }
          ].map((item, idx) => (
            <div key={idx} className="relative group p-8 rounded-[2rem] bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-2xl hover:shadow-purple-50 transition-all duration-300">
              <div className="text-6xl font-black text-gray-200 group-hover:text-purple-100 transition-colors mb-4">
                {item.step}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 relative z-10">{item.title}</h3>
              <p className="text-gray-500 relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;