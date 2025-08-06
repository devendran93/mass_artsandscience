import React from "react"

const BASE = "/mass_artsandscience2";

const XeroxCenter = () => {
  return (
    <div className="mx-auto p-6 flex flex-col md:flex-row items-center bg-white shadow-lg rounded-lg">
      {/* Image Section */}
      <div className="md:w-1/2">
        <img
          src= {`${BASE}/arts_images/images/amenities/xerox.jpg`}
          alt="Xerox Center"
          className="w-full h-auto"
        />
      </div>

      {/* Text Section */}
      <div className="md:w-1/2 md:text-left p-6">
        <h1 className="text-3xl text-center font-bold text-gray-800 mb-4">📄 Xerox Center</h1>
        <p className="font-medium text-gray-700 mb-3">
        The College has Photocopying and Printing facility is also available to cater to the daily need of students. Photocopy facility on payment basics.
        </p>
        <p className="text-lg text-gray-700 font-semibold">
          📌 Photocopying is available on a **payment basis**.
        </p>
      </div>
    </div>
  );
};

export default XeroxCenter;
