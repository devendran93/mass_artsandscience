import React from "react";

const BASE = "/mass_artsandscience";

const XeroxCenter = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Xerox Center</h1>
      </div>

      {/* Card Container */}
      <div className="bg-white shadow-lg rounded-xl flex flex-col md:flex-row items-center overflow-hidden">
        {/* Image Section */}
        <div className="md:w-1/2">
          <img
            src={`${BASE}/arts_images/images/amenities/xerox.jpg`}
            alt="Xerox Center"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-fuchsia-700 mb-4 text-center md:text-left">
            📄 Xerox Center
          </h1>
          <p className="text-gray-700 font-medium mb-4 text-justify">
            The College provides Photocopying and Printing facilities to cater to the daily needs of students. This service is available on a **payment basis**.
          </p>
          <ul className="list-disc list-inside text-gray-700 font-semibold space-y-2">
            <li>Photocopying of study material and notes.</li>
            <li>Printing services for assignments and project reports.</li>
            <li>High-quality machines ensuring clear output.</li>
            <li>Open during college working hours.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default XeroxCenter;
