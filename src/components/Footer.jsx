// src/components/Footer.jsx
import { FaLinkedin, FaInstagram, FaFacebook, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#151e2b] text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold text-white">
            Cod<span className="text-gray-400">veda</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed">
            We're passionate about helping businesses and individuals navigate
            the digital landscape with innovative IT solutions.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-white">
              <FaLinkedin size={22} />
            </a>
            <a href="#" className="hover:text-white">
              <FaInstagram size={22} />
            </a>
            <a href="#" className="hover:text-white">
              <FaFacebook size={22} />
            </a>
            <a href="#" className="hover:text-white">
              <FaXTwitter size={22} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Services</a></li>
            <li><a href="#" className="hover:text-white">Courses</a></li>
            <li><a href="#" className="hover:text-white">Internships</a></li>
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Term and Conditions</a></li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Courses</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Web Development</a></li>
            <li><a href="#" className="hover:text-white">Python Tutorial</a></li>
            <li><a href="#" className="hover:text-white">Java Tutorial</a></li>
            <li><a href="#" className="hover:text-white">Javascript Tutorial</a></li>
            <li><a href="#" className="hover:text-white">Data Analysis</a></li>
            <li><a href="#" className="hover:text-white">C++ Tutorial</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Contact Us</h2>
          <ul className="space-y-2 text-sm">
            <li>Chandrapur,</li>
            <li>Maharashtra</li>
            <li><a href="mailto:support@codveda.com" className="hover:text-white">support@codveda.com</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
