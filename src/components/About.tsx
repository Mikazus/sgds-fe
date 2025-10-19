import React from 'react';

const About: React.FC = () => {
  const achievements = [
    '5,000+ active members from various backgrounds',
    '15,000+ trees successfully planted in urban areas',
    '25 environmental programs that have implemented',
    '30+ reduction in plastic use in the community'
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">About Us</h2>

        {/* Main About Content */}
        <div className="mb-20">
          <p className="text-center text-gray-600 mb-16 text-lg">
            Kompilasi Lingkungan hari cerain akan membantu semua hal untuk yang akan menjawab keberlanjutan, upaya dan berkelanjutan untuk menciptakan Persepsi positif.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Travel Stories</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Starting from a group of individuals' concern about the worsening environmental conditions, the Sustainable Green Environment Community was formed in 2020 with a determination to make a real difference. We believe that every small action, when taken together, can create a tremendous impact. From tree-planting programs to environmental education, every step we take is dedicated to a greener and more sustainable future.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, we are proud to be known by thousands of individuals who share the same vision—creating a healthier environment for current and future generations.
              </p>
            </div>

            {/* Right Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Achievements</h3>
              <ul className="space-y-4">
                {achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-lime-500 font-bold text-xl mt-1">✓</span>
                    <span className="text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Travel Stories with Image */}
        <div className="border-4 border-blue-500 p-8 bg-blue-50 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <img
                src="https://placehold.co/400x300?text=Environmental+Garden"
                alt="Colorful garden with pink and white flowers showing environmental conservation efforts"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Travel Stories</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Starting from a group of individuals' concern about the worsening environmental conditions, the Sustainable Green Environment Community was formed in 2020 with a determination to make a real difference. We believe that every small action, when taken together, can create a tremendous impact. From tree-planting programs to environmental education, every step we take is dedicated to a greener and more sustainable future.
              </p>
              <ul className="mt-6 space-y-2">
                {achievements.slice(0, 2).map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-lime-500 font-bold">✓</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;