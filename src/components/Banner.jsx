import React from "react";

const Banner = () => {
  return (

    <div className="hidden md:flex items-center justify-between max-w-7xl mx-auto px-8 py-2 text-black">

      {/* Left: College Logo */}
      <div className="flex-shrink-0 mr-1">
        <img 
          src="../mass_artsandscience2/arts_images/images/logo/arts.png" 
          alt="College Logo" 
          className="h-32 w-32 object-cover" 
        />
      </div>

      {/* Center: College Name & Approvals */}
      <div className="text-center flex-1">
        <h1 className="text-4xl md:text-5xl text-rose-800 font-extrabold tracking-wide">
          MASS COLLEGE OF ARTS AND SCIENCE
        </h1>

        <p className="text-xl font-bold text-rose-800 tracking-wide">
          CHENNAI SALAI, KALLAPULIYUR VILLAGE, KUMBAKONAM - 612 001
        </p>

        <p className="text-lg font-bold text-rose-800 tracking-wide">
          Approved by AICTE   |   Affiliated to Bharathidasan University
        </p>

        <p className="text-lg font-bold text-rose-800 tracking-wide">
          Recognized under Section 12(f) & 2(b) of the UGC Act, 1956 - ISO 9001:2005 Certified
        </p>
      </div>

      {/* Right: Admission Open Logo */}
      <div className="flex-shrink-0 ml-2">
        <img 
          src="../mass_artsandscience2/arts_images/images/logo/admission.png" 
          alt="Admission Open" 
          className="h-32 w-32 object-cover" 
        />
      </div>

    </div>
  );
};

export default Banner;
