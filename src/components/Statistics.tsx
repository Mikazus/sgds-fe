<<<<<<< HEAD
import React from 'react';

interface Stat {
  number: string;
  label: string;
  icon: string;
}

const Statistics: React.FC = () => {
  const stats: Stat[] = [
    { number: '5,000+', label: 'Active Members', icon: '👥' },
    { number: '1,200+', label: 'Trees Planted', icon: '🌳' },
    { number: '3 Tons', label: 'Waste Managed', icon: '♻️' },
    { number: '50+', label: 'Programs', icon: '📋' }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t-4 border-blue-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="border-2 border-blue-400 bg-white hover:shadow-lg transition-shadow rounded-lg p-8 text-center"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</p>
              <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

=======
import React, { useEffect, useState } from 'react';

interface Stat {
  number: string;
  label: string;
  icon: string;
}

const Statistics: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const stats: Stat[] = [
    { number: '5,000+', label: 'Active Members', icon: '👥' },
    { number: '1,200+', label: 'Trees Planted', icon: '🌳' },
    { number: '3 Tons', label: 'Waste Managed', icon: '♻️' },
    { number: '50+', label: 'Programs', icon: '📋' }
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

    const section = document.querySelector('#stats-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="stats-section" className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t-4 border-blue-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`border-2 border-blue-400 bg-white hover:shadow-2xl transition-all rounded-lg p-8 text-center hover-lift cursor-pointer group ${
                isVisible ? `animate-slideInUp` : 'opacity-0'
              }`}
              style={{
                animationDelay: isVisible ? `${idx * 100}ms` : '0ms',
              }}
            >
              <div className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-125 group-hover:animate-float">
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-green-600">
                {stat.number}
              </p>
              <p className="text-gray-600 text-sm font-medium transition-colors duration-300 group-hover:text-gray-800">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
export default Statistics;