import React from 'react';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';

interface HeroProps {
  scrollToOrder: () => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToOrder }) => {
  return (
    <div className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20 lg:pt-0">
      
      {/* Abstract Background Blob (Splash Effect) */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-100 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-50 rounded-full blur-3xl opacity-60 -translate-x-1/3 translate-y-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left pt-10 lg:pt-0 order-2 lg:order-1">
            
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-sm">
              <Star className="w-4 h-4 fill-purple-700" />
              <span>#1 Rated Body Wash in Nigeria</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              Cosmetics that <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
                Everyone loves!
              </span>
            </h1>

            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Turn every shower into a spa-like escape. Relax your body and melt away stress with the soothing power of Provence Lavender.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={scrollToOrder}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white text-lg font-bold py-4 px-10 rounded-full shadow-xl shadow-purple-200 transform transition hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                Order Now <ArrowRight className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-[-10px]">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="ml-4 text-sm font-semibold text-gray-600">
                  4.8/5 Rating
                </div>
              </div>
            </div>
            
            <p className="mt-6 text-sm text-gray-400 font-medium">
              🚚 Pay on Delivery Available Nationwide
            </p>

          </div>

          {/* Product Image with "Splash" vibe */}
          <div className="w-full lg:w-1/2 flex justify-center relative order-1 lg:order-2">
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
              
              {/* The "Splash" Circle Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-200 to-pink-100 rounded-full opacity-50 animate-pulse"></div>
              <div className="absolute w-[90%] h-[90%] bg-white rounded-full shadow-2xl shadow-purple-200/50 flex items-center justify-center">
                
                {/* Product Image */}
                <div className="relative w-[60%] h-[120%] -mt-10 transform transition-transform duration-700 hover:-translate-y-4">
                  <img 
                    src="https://i.ibb.co/VWDLhVDy/Minimalist-Poster-design-idea.jpg" 
                    alt="Happy Bath Provence Lavender Essence Body Wash" 
                    className="w-full h-full object-cover rounded-[3rem] shadow-2xl"
                  />
                  
                  {/* Floating Tags */}
                  <div className="absolute top-10 -right-8 bg-white/80 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-white flex items-center gap-3 animate-float">
                    <div className="bg-green-100 p-2 rounded-full">
                      <ShoppingBag className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold">Best Seller</p>
                      <p className="text-sm font-bold text-gray-900">Lavender</p>
                    </div>
                  </div>

                  <div className="absolute bottom-20 -left-8 bg-white/80 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-white flex items-center gap-3 animate-float" style={{animationDelay: '2s'}}>
                    <div className="bg-purple-100 p-2 rounded-full">
                      <Star className="w-5 h-5 text-purple-600 fill-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-bold">Rating</p>
                      <p className="text-sm font-bold text-gray-900">4.9/5.0</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;