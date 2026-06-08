import React from "react";


const Banner = () => {
  return (

    <div className="hidden md:flex items-center justify-between max-w-7xl mx-auto px-8 py-2 text-black">

      {/* Left: College Logo */}
      <div className="flex-shrink-0 mr-1">
        <img
          src={`${import.meta.env.BASE_URL}/images/images/logo/arts.png`}
          alt="College Logo" 
          className="h-32 w-32 object-cover" 
        />
      </div>

      {/* Center: College Name & Approvals */}
      <div className="text-center flex-1">
        <h1 className="text-4xl md:text-5xl text-black font-black tracking-wide">
          MASS COLLEGE OF ARTS AND SCIENCE
        </h1>

        <p className="text-xl font-bold text-black tracking-wide">
          CHENNAI SALAI, KALLAPULIYUR VILLAGE, KUMBAKONAM - 612 501
        </p>

        <p className="text-lg font-bold text-black tracking-wide">
          Approved by AICTE   |   Affiliated to Bharathidasan University
        </p>

        <p className="text-lg font-bold text-black tracking-wide">
          Recognized under Section 2(f) & 12(B) of the UGC Act, 1956 - ISO 9001:2005 Certified Institution
        </p>
      </div>

      {/* Right: Admission Open Logo */}
      <div className="flex-shrink-0 ml-2">
        <img 
          src={`${import.meta.env.BASE_URL}/images/images/logo/admission.png`}
          alt="Admission Open" 
          className="h-32 w-32 object-cover" 
        />
      </div>

    </div>
  );
};

export default Banner;
