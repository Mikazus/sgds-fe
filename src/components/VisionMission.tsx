import React from 'react';

interface VisionItem {
  title: string;
  description: string;
  icon: string;
}

const VisionMission: React.FC = () => {
  const visionMissionGoals: VisionItem[] = [
    {
      title: 'Vision',
      description: 'To be a leading environmental platform for sustainable development and eco-friendly practice.',
      icon: '👁️'
    },
    {
      title: 'Mission',
      description: 'To be a leading environmental community that gives voice to environmental action and inclusion.',
      icon: '🎯'
    },
    {
      title: 'Mark',
      description: 'To be a leading environmental community that gives voice to environmental action and inclusion.',
      icon: '✓'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visionMissionGoals.map((item, idx) => (
            <div
              key={idx}
              className="border-2 border-gray-300 hover:border-green-600 transition-all bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionMission;