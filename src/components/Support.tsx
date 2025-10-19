import React from 'react';
import { Heart, ChevronRight } from 'lucide-react';

const Support: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-4xl mx-auto bg-gradient-to-r from-lime-300 to-lime-400 rounded-2xl p-12 text-center shadow-lg">
        <Heart className="w-12 h-12 text-gray-900 mx-auto mb-4" />
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Support Our Movement</h2>
        <p className="text-gray-800 text-lg mb-8">
          Every contribution you make helps create a greener and more sustainable environment.
        </p>
        <button className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-3 rounded-lg transition flex items-center justify-center gap-2 mx-auto">
          Donate Now <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default Support;