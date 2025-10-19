<<<<<<< HEAD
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
=======
import React, { useEffect, useState } from 'react';
import { Trash2, Leaf, GraduationCap, ChevronRight } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface Program {
  title: string;
  description: string;
  stats: string[];
  icon: LucideIcon;
}

const Programs: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const programs: Program[] = [
    {
      title: 'Waste Bank',
      description: 'Community-based waste management program to reduce waste and increase community income.',
      stats: ['Participant', '2.5 tons of managed waste', '450+ Participant'],
      icon: Trash2
    },
    {
      title: 'Tree Planting',
      description: 'Tree planting activities in urban areas and critical land to improve air quality and prevent erosion.',
      stats: ['Participant', '2.5 tons of managed waste', '450+ Participant'],
      icon: Leaf
    },
    {
      title: 'School Education',
      description: 'Environmental education programs in schools to build awareness from an early age about nature conservation.',
      stats: ['Participant', '2.5 tons of managed waste', '450+ Participant'],
      icon: GraduationCap
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.querySelector('#programs-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="program" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className={`border-4 border-blue-500 p-12 bg-gray-50 rounded-lg shadow-lg transition-all duration-500 ${
          isVisible ? 'animate-slideInUp' : 'opacity-0'
        } hover:shadow-2xl`} id="programs-section">
          <h2 className={`text-4xl font-bold text-center text-gray-900 mb-4 ${
            isVisible ? 'animate-fadeInDown' : 'opacity-0'
          }`}>
            Program
          </h2>
          <p className={`text-center text-gray-600 mb-12 max-w-2xl mx-auto ${
            isVisible ? 'animate-fadeInUp' : 'opacity-0'
          }`}>
            Various innovative programs that have been proven to have a positive impact on the environment and society.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div
                  key={idx}
                  className={`bg-lime-300 border-0 overflow-hidden rounded-lg p-6 shadow-md hover:shadow-2xl transition-all hover-lift group cursor-pointer ${
                    isVisible ? `animate-slideInUp` : 'opacity-0'
                  }`}
                  style={{
                    animationDelay: isVisible ? `${idx * 150}ms` : '0ms',
                  }}
                >
                  <Icon className="w-10 h-10 text-gray-900 mb-4 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3 transition-colors duration-300 group-hover:text-green-700">
                    {program.title}
                  </h3>
                  <p className="text-gray-800 text-sm mb-4 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                    {program.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {program.stats.map((stat, idx) => (
                      <p key={idx} className="text-sm text-gray-800 transition-transform duration-300 hover:translate-x-2">
                        <span className="font-semibold">{stat}</span>
                      </p>
                    ))}
                  </div>

                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                    Learn More <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button className={`bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold px-6 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 mx-auto hover-lift shadow-md ${
              isVisible ? 'animate-fadeInUp' : 'opacity-0'
            }`}>
              All Programs <ChevronRight className="w-4 h-4 transition-transform hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
