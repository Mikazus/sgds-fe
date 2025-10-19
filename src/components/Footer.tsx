import React from 'react';
import { Leaf } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-green-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6" />
              <span className="text-xl font-bold">Terra</span>
            </div>
            <p className="text-green-100 text-sm">
              Save intention and impact. Preserve the earth, together.
            </p>
          </div>

          {/* Main Menu */}
          <div>
            <h4 className="font-bold mb-4 text-white">Main Menu</h4>
            <ul className="space-y-2 text-green-100 text-sm">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#program" className="hover:text-white transition">Program</a></li>
              <li><a href="#event" className="hover:text-white transition">Event</a></li>
            </ul>
          </div>

          {/* Program */}
          <div>
            <h4 className="font-bold mb-4 text-white">Program</h4>
            <ul className="space-y-2 text-green-100 text-sm">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#program" className="hover:text-white transition">Program</a></li>
              <li><a href="#" className="hover:text-white transition">Donate Us</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-bold mb-4 text-white">Contact Us</h4>
            <ul className="space-y-2 text-green-100 text-sm">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#program" className="hover:text-white transition">Program</a></li>
              <li><a href="#" className="hover:text-white transition">Support</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-green-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-green-100 text-sm">
            Terra © all rights reserved
          </p>
          <div className="flex gap-6 text-green-100 text-sm mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;