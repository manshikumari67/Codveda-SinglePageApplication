import React from 'react';
import ServicesSection from '../components/ServicesSection';

const Home = () => {
  return (
    <>
    <section className="relative bg-gradient-to-br from-blue-700 to-indigo-900 text-white py-20 md:py-32 lg:py-40 min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Optional: Add a subtle background pattern or shape for extra visual interest */}
      <div className="absolute inset-0 z-0 opacity-10">
        {/* You can replace this with an SVG pattern or an image */}
        <svg className="h-full w-full" fill="none" viewBox="0 0 100 100">
          <defs>
            <pattern id="pattern-svg" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-svg)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-8 drop-shadow-lg">
          Transforming Education, Careers & Technology
        </h1>

        {/* Tags/Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <span className="bg-blue-600 hover:bg-blue-500 text-white text-sm md:text-base font-medium px-5 py-2 rounded-full shadow-lg transition duration-300 ease-in-out cursor-pointer">
            Educational programs
          </span>
          <span className="bg-blue-600 hover:bg-blue-500 text-white text-sm md:text-base font-medium px-5 py-2 rounded-full shadow-lg transition duration-300 ease-in-out cursor-pointer">
            IT training
          </span>
        </div>

        {/* Description Paragraph */}
        <p className="text-lg sm:text-xl md:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto drop-shadow-md">
          Empowering students and freshers with internships, training, and industry ready
          projects plus IT services for growing businesses.
        </p>

        {/* Optional: Add a call-to-action button */}
        {/*
        <div className="mt-12">
          <button className="bg-white text-blue-800 hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
            Learn More
          </button>
        </div>
        */}
      </div>
    </section>

    <ServicesSection />
    </>
  );
};

export default Home;
