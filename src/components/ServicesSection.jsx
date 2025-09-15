import React from 'react';

const ServicesSection = () => {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
          Our services
        </p>
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-12">
          What We Offer
        </h2>
        
        <div className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Internship Programs
          </h3>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Practical tracks in <strong className="font-semibold text-gray-800">AI/ML, Data Science, Web Development, Business Analytics</strong> with mentor check-ins and a completion certificate.
          </p>
        </div>
        
        <div className="mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Courses & Workshops
          </h3>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Focused, project-based learning to strengthen fundamentals and employability.
          </p>
        </div>
        
        <div className="mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            IT Services & Consultancy
          </h3>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            From prototypes to production, we help teams ship faster and smarter.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          <span className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-full shadow-md">
            Internships
          </span>
          <span className="bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-full shadow-md">
            Data science training
          </span>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;