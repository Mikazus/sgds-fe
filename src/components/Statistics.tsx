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

export default Statistics;