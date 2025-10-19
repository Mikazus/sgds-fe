<<<<<<< HEAD
import React from 'react';
import { Trash2, Leaf, GraduationCap, ChevronRight } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface Program {
  title: string;
  description: string;
  stats: string[];
  icon: LucideIcon;
}

const Programs: React.FC = () => {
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

  return (
    <section id="program" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="border-4 border-blue-500 p-12 bg-gray-50 rounded-lg">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Program</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Various innovative programs that have been proven to have a positive impact on the environment and society.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div key={idx} className="bg-lime-300 border-0 overflow-hidden rounded-lg p-6 shadow-md hover:shadow-lg transition">
                  <Icon className="w-10 h-10 text-gray-900 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                  <p className="text-gray-800 text-sm mb-4 leading-relaxed">{program.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {program.stats.map((stat, idx) => (
                      <p key={idx} className="text-sm text-gray-800">
                        <span className="font-semibold">{stat}</span>
                      </p>
                    ))}
                  </div>

                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button className="bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold px-6 py-2 rounded-lg transition flex items-center justify-center gap-2 mx-auto">
              All Programs <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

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
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
        <div
          className={`border-4 border-blue-500 p-12 bg-gray-50 rounded-lg shadow-lg transition-all duration-500 ${
            isVisible ? 'animate-slideInUp' : 'opacity-0'
          } hover:shadow-2xl`}
          id="programs-section"
        >
          <h2
            className={`text-4xl font-bold text-center text-gray-900 mb-4 ${
              isVisible ? 'animate-fadeInDown' : 'opacity-0'
            }`}
          >
            Program
          </h2>
          <p
            className={`text-center text-gray-600 mb-12 max-w-2xl mx-auto ${
              isVisible ? 'animate-fadeInUp' : 'opacity-0'
            }`}
          >
            Various innovative programs that have been proven to have a positive impact on the environment and society.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              const isHovered = hoveredCard === idx;

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`bg-lime-300 border-0 overflow-hidden rounded-xl p-6 cursor-pointer transition-all duration-500 ease-out transform perspective ${
                    isVisible ? `animate-slideInUp` : 'opacity-0'
                  } ${
                    isHovered
                      ? 'shadow-2xl scale-110 -translate-y-4 z-20'
                      : 'shadow-md hover:shadow-xl'
                  }`}
                  style={{
                    animationDelay: isVisible ? `${idx * 150}ms` : '0ms',
                    transform: isHovered
                      ? 'translateY(-20px) scale(1.1)'
                      : 'translateY(0) scale(1)',
                  }}
                >
                  <div className="relative h-full">
                    {/* Icon Container */}
                    <div
                      className={`mb-4 transition-all duration-500 ${
                        isHovered ? 'scale-125 rotate-12' : 'scale-100 rotate-0'
                      }`}
                    >
                      <Icon className="w-12 h-12 text-gray-900" />
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-xl font-bold text-gray-900 mb-3 transition-all duration-500 ${
                        isHovered ? 'text-green-700' : 'text-gray-900'
                      }`}
                    >
                      {program.title}
                    </h3>

                    {/* Description */}
                    <p
                      className={`text-gray-800 text-sm mb-4 leading-relaxed transition-all duration-500 ${
                        isHovered ? 'text-gray-900 font-medium' : 'text-gray-800'
                      }`}
                    >
                      {program.description}
                    </p>

                    {/* Stats */}
                    <div
                      className={`space-y-2 mb-6 transition-all duration-500 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-90'
                      }`}
                    >
                      {program.stats.map((stat, statIdx) => (
                        <p
                          key={statIdx}
                          className="text-sm text-gray-800 transition-transform duration-300 hover:translate-x-2"
                        >
                          <span className="font-semibold">{stat}</span>
                        </p>
                      ))}
                    </div>

                    {/* Button */}
                    <button
                      className={`w-full font-semibold py-2 px-4 rounded-lg transition-all duration-500 flex items-center justify-center gap-2 group/btn ${
                        isHovered
                          ? 'bg-green-700 hover:bg-green-800 text-white shadow-lg'
                          : 'bg-green-600 hover:bg-green-700 text-white'
                      }`}
                    >
                      Learn More{' '}
                      <ChevronRight
                        className={`w-4 h-4 transition-all duration-500 ${
                          isHovered ? 'translate-x-2' : 'translate-x-0'
                        }`}
                      />
                    </button>

                    {/* Animated Background Accent */}
                    <div
                      className={`absolute -top-2 -right-2 w-20 h-20 bg-green-400 rounded-full opacity-0 transition-all duration-500 ${
                        isHovered ? 'opacity-20 scale-150' : 'opacity-0 scale-100'
                      }`}
                      style={{
                        filter: 'blur(20px)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <button
              className={`bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold px-6 py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 mx-auto hover-lift shadow-md ${
                isVisible ? 'animate-fadeInUp' : 'opacity-0'
              }`}
            >
              All Programs <ChevronRight className="w-4 h-4 transition-transform hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
export default Programs;