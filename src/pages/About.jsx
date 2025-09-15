import React from "react";
import { FaBusinessTime, FaLaptopCode, FaUsers, FaAward, FaBuilding, FaChalkboardTeacher } from "react-icons/fa";

export default function About() {
  const stats = [
    {
      icon: <FaUsers className="w-8 h-8 text-blue-500" />,
      value: "1,800+",
      label: "Happy Interns",
      badge: "IT internship programs",
    },
    {
      icon: <FaAward className="w-8 h-8 text-blue-600" />,
      value: "200+",
      label: "Stipend Scholars",
    },
    {
      icon: <FaBuilding className="w-8 h-8 text-green-600" />,
      value: "20+",
      label: "Clients",
    },
    {
      icon: <FaChalkboardTeacher className="w-8 h-8 text-purple-600" />,
      value: "50+",
      label: "Expert Mentors",
    },
  ];

  return (
    <section className="py-16 bg-white" id="about">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Story
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Founded with a vision to bridge the gap between education and industry
            requirements
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Where We Started
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded with a vision to bridge the gap between education and industry
              requirements, Codveda Technologies has emerged as a leading IT solutions
              provider and educational institution. Our journey began with a simple
              mission: to create opportunities for aspiring technologists while
              delivering exceptional solutions to businesses.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-full">
                <FaBusinessTime size={16} /> Business solutions
              </span>
              <span className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-full">
                <FaLaptopCode size={16} /> IT training
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://images.pexels.com/photos/1181355/pexels-photo-1181355.jpeg"
              alt="Our Team"
              className="rounded-xl shadow-lg w-full max-w-md"
            />
          </div>
        </div>

        {/* Our Impact Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Impact</h2>
          <p className="mt-2 text-gray-600">
            The numbers that reflect our commitment to excellence and growth
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-xl shadow-md p-6 flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="mt-4 text-2xl font-bold text-black">{item.value}</h3>
              <p className="text-gray-600">{item.label}</p>

              {item.badge && (
                <span className="mt-2 inline-block px-3 py-1 text-sm rounded-full bg-blue-600 text-white shadow">
                  {item.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
