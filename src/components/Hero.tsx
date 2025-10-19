<<<<<<< HEAD
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <img
        src="https://placehold.co/1920x1080?text=Green+Environmental+Background"
        alt="Hero background showing beautiful green field landscape with sustainable environment"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Turn intention into impact. Preserve the earth, together.
          </h1>
          <p className="text-xl text-gray-100 mb-8">
            The planet bleeds while we watch. Our platform transforms silent concern into powerful action.
          </p>
          <button className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold text-lg px-8 py-6 rounded-lg transition flex items-center gap-2">
            Learn More <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

=======
import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <img
        src="https://placehold.co/1920x1080?text=Green+Environmental+Background"
        alt="Hero background showing beautiful green field landscape with sustainable environment"
        className="absolute inset-0 w-full h-full object-cover scale-105 animate-slideInUp"
      />
      <div className="absolute inset-0 bg-black/40 transition-colors duration-1000" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight animate-fadeInDown animation-delay-100">
            Turn intention into impact. Preserve the earth, together.
          </h1>
          <p className="text-xl text-gray-100 mb-8 animate-fadeInUp animation-delay-200">
            The planet bleeds while we watch. Our platform transforms silent concern into powerful action.
          </p>
          <button className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold text-lg px-8 py-6 rounded-lg transition-all duration-300 flex items-center gap-2 hover-lift shadow-lg animate-slideInUp animation-delay-300 hover:animate-pulse-glow">
            Learn More <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
export default Hero;