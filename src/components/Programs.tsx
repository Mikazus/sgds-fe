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

export default Programs;