<<<<<<< HEAD
import React from 'react';
import { Leaf, Menu, X } from 'lucide-react';

interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <nav className="sticky top-0 z-50 bg-transparent border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">Terra</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 bg-white rounded-full px-5 py-2">
            <a href="#home" className="text-gray-700 hover:text-green-600 transition">Home</a>
            <a href="#about" className="text-gray-700 hover:text-green-600 transition">About Us</a>
            <a href="#program" className="text-gray-700 hover:text-green-600 transition">Program</a>
            <a href="#event" className="text-gray-700 hover:text-green-600 transition">Event</a>
            <a href="#article" className="text-gray-700 hover:text-green-600 transition">Article</a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-semibold">
              Donate Us
            </button>
            <button className="px-4 py-2 bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-lg transition">
              Join Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200 pt-4">
            <a href="#home" className="block py-2 text-gray-700 hover:text-green-600 font-medium">Home</a>
            <a href="#about" className="block py-2 text-gray-700 hover:text-green-600 font-medium">About Us</a>
            <a href="#program" className="block py-2 text-gray-700 hover:text-green-600 font-medium">Program</a>
            <a href="#event" className="block py-2 text-gray-700 hover:text-green-600 font-medium">Event</a>
            <a href="#article" className="block py-2 text-gray-700 hover:text-green-600 font-medium">Article</a>
            <div className="flex gap-2 pt-2">
              <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition">
                Donate
              </button>
              <button className="flex-1 px-4 py-2 bg-lime-400 text-gray-900 font-semibold rounded-lg hover:bg-lime-500 transition">
                Join
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

=======
import React from 'react';
import { Leaf, Menu, X } from 'lucide-react';

interface NavigationProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-md animate-slideInDown">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <Leaf className="w-8 h-8 text-green-600 transition-transform group-hover:rotate-12" />
            <span className="text-xl font-bold text-gray-900 transition-colors group-hover:text-green-600">
              Terra
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About Us', 'Program', 'Event', 'Article'].map((item, idx) => (
              <a
                key={idx}
                href={`#${item.toLowerCase().replace(' ', '')}`}
                className="text-gray-700 hover:text-green-600 transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-300 font-semibold hover-lift shadow-sm">
              Donate Us
            </button>
            <button className="px-4 py-2 bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold rounded-lg transition-all duration-300 hover-lift shadow-sm">
              Join Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 transition-transform duration-300"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200 pt-4 animate-slideInDown">
            {['Home', 'About Us', 'Program', 'Event', 'Article'].map((item, idx) => (
              <a
                key={idx}
                href={`#${item.toLowerCase().replace(' ', '')}`}
                className="block py-2 text-gray-700 hover:text-green-600 font-medium transition-colors duration-300"
              >
                {item}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-all duration-300">
                Donate
              </button>
              <button className="flex-1 px-4 py-2 bg-lime-400 text-gray-900 font-semibold rounded-lg hover:bg-lime-500 transition-all duration-300">
                Join
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
export default Navigation;