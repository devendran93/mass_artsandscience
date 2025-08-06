import { useState } from "react";
import { motion as Motion } from "framer-motion";

const recruiters = [
  { name: "TCS", logo: "../mass_artsandscience2/arts_images/images/recruiters/tcs.png" },
  { name: "TATA", logo: "../mass_artsandscience2/arts_images/images/recruiters/tata.png" },
  { name: "WIPRO", logo: "../mass_artsandscience2/arts_images/images/recruiters/wipro.png" },
  { name: "NIVEN", logo: "../mass_artsandscience2/arts_images/images/recruiters/niven.png" },
  { name: "SBI", logo: "../mass_artsandscience2/arts_images/images/recruiters/sbi.png" },
  { name: "SIFY", logo: "../mass_artsandscience2/arts_images/images/recruiters/sify.png" },
  { name: "ZOHO", logo: "../mass_artsandscience2/arts_images/images/recruiters/zoho.png" },
];

const Recruiters = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className=" relative text-gray-800  py-10 overflow-hidden">
      <h2 className="text-4xl font-bold text-center mb-6">Our Recruiters</h2>

      {/* Scrolling container */}
      <div
        className="relative border-y-4 border-gray-900 flex w-full bormax-w-5xl mx-auto overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <Motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{
            x: isPaused ? 0 : ["0%", "-20%"],
          }}
          transition={{
            ease: "linear",
            repeat: Infinity,
            duration: 20,
          }}
        >
          {[...recruiters, ...recruiters].map((company, index) => (
            <div
              key={index}
              className="bg-white p-1  rounded-lg shadow-lg cursor-pointer flex items-center justify-center w-40"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-100 w-100 object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </Motion.div>
      </div>
    </div>
  );
};

export default Recruiters;
