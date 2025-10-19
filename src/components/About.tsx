<<<<<<< HEAD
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

=======
import React, { useEffect, useState } from 'react';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const achievements = [
    '5,000+ active members from various backgrounds',
    '15,000+ trees successfully planted in urban areas',
    '25 environmental programs that have implemented',
    '30+ reduction in plastic use in the community'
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

    const section = document.querySelector('#about-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className={`text-4xl font-bold text-center text-gray-900 mb-16 ${
          isVisible ? 'animate-fadeInDown' : 'opacity-0'
        }`}>
          About Us
        </h2>

        {/* Main About Content */}
        <div className="mb-20" id="about-section">
          <p className={`text-center text-gray-600 mb-16 text-lg ${
            isVisible ? 'animate-fadeInUp' : 'opacity-0'
          }`}>
            Kompilasi Lingkungan hari cerain akan membantu semua hal untuk yang akan menjawab keberlanjutan, upaya dan berkelanjutan untuk menciptakan Persepsi positif.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className={`${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 transition-colors duration-300 hover:text-green-600">
                Our Travel Stories
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4 hover:text-gray-900 transition-colors duration-300">
                Starting from a group of individuals' concern about the worsening environmental conditions, the Sustainable Green Environment Community was formed in 2020 with a determination to make a real difference. We believe that every small action, when taken together, can create a tremendous impact. From tree-planting programs to environmental education, every step we take is dedicated to a greener and more sustainable future.
              </p>
              <p className="text-gray-700 leading-relaxed hover:text-gray-900 transition-colors duration-300">
                Today, we are proud to be known by thousands of individuals who share the same vision—creating a healthier environment for current and future generations.
              </p>
            </div>

            {/* Right Column */}
            <div className={`${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 transition-colors duration-300 hover:text-green-600">
                Our Achievements
              </h3>
              <ul className="space-y-4">
                {achievements.map((achievement, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 hover-lift transition-all duration-300 p-2 rounded-lg hover:bg-gray-50"
                  >
                    <span className="text-lime-500 font-bold text-xl mt-1 transition-transform duration-300 hover:scale-125">
                      ✓
                    </span>
                    <span className="text-gray-700 hover:text-gray-900 transition-colors duration-300">
                      {achievement}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Travel Stories with Image */}
        <div className={`border-4 border-blue-500 p-8 bg-blue-50 rounded-lg shadow-lg transition-all duration-500 ${
          isVisible ? 'animate-scaleIn' : 'opacity-0'
        } hover:shadow-2xl`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="overflow-hidden rounded-lg">
              <img
                src="https://placehold.co/400x300?text=Environmental+Garden"
                alt="Colorful garden with pink and white flowers showing environmental conservation efforts"
                className="w-full h-64 object-cover rounded-lg shadow-lg transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 transition-colors duration-300 hover:text-green-600">
                Our Travel Stories
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4 hover:text-gray-900 transition-colors duration-300">
                Starting from a group of individuals' concern about the worsening environmental conditions, the Sustainable Green Environment Community was formed in 2020 with a determination to make a real difference. We believe that every small action, when taken together, can create a tremendous impact. From tree-planting programs to environmental education, every step we take is dedicated to a greener and more sustainable future.
              </p>
              <ul className="mt-6 space-y-2">
                {achievements.slice(0, 2).map((achievement, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-gray-700 hover:text-green-600 transition-colors duration-300"
                  >
                    <span className="text-lime-500 font-bold transition-transform duration-300 hover:scale-125">
                      ✓
                    </span>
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

>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
export default About;