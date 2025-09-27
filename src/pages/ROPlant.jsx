import React from "react";

const BASE = "/mass_artsandscience";

const ROPlant = () => {
  return (
    <div className="mx-auto max-w-7xl  px-6 py-10">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">RO Plant</h1>
      </div>

      <div className="bg-white p-6  flex flex-col md:flex-row items-center">
        {/* Image Section */}
        <div className="md:w-1/2">
          <img 
            src= {`${BASE}/arts_images/images/amenities/ro.png`}
            alt="RO Plant" 
            className="w-full"
          />
        </div>

        {/* Text Section */}
        <div className="md:w-1/2 md:pl-6 md:text-left">
          <h2 className="text-3xl font-bold text-center text-fuchsia-700 mb-4">💧 RO Plant</h2>
          <p className="text-gray-700 text-justify font-medium mb-4">
            The Institution has Reverse Osmosis Plant to provide Drinking water to the college. The entire college campus is facilitated with pure Reverse Osmosis (RO) drinking water cater to the need of pure and safe drinking water to all. The water treatment plant provides safe drinking water at every tap on the campus. A high level of maintenance attention and regular testing ensure the quality of the water. Water treatment plant with reverse osmosis technology is available to provide quality drinking water.          
          </p>
        </div>
      </div>
    </div>
  );
};

export default ROPlant;
