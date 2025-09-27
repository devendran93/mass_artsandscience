import React, { useState } from "react";

const BASE = "/mass_artsandscience";

const Laboratory = () => {
  const labs = [
    {
      name: "Computer Lab",
      description: `Our modern Computer Lab is equipped with high-end systems, internet connectivity, and software tools to support learning, coding, and research projects.`,
      images: [
        `${BASE}/arts_images/images/amenities/lab1.jpg`,
        `${BASE}/arts_images/images/amenities/lab2.jpg`,
      ],
    },
    {
      name: "Physics Lab",
      description: `Physics Lab provides practical exposure to concepts learned in classrooms with state-of-the-art instruments and experimental setups.`,
      images: [
        `${BASE}/arts_images/images/amenities/lab3.jpg`,
        `${BASE}/arts_images/images/amenities/lab4.jpg`,
      ],
    },
    {
      name: "Chemistry Lab",
      description: `Chemistry Lab includes separate sections for organic, inorganic, and physical chemistry with proper safety measures.`,
      images: [
        `${BASE}/arts_images/images/amenities/lab5.jpg`,
        `${BASE}/arts_images/images/amenities/lab6.jpg`,
      ],
    },
    {
      name: "Biochemistry Lab",
      description: `Biochemistry Lab supports practical learning in enzyme studies, molecular biology, and chemical reactions relevant to life sciences.`,
      images: [
        `${BASE}/arts_images/images/amenities/lab7.jpg`,
        `${BASE}/arts_images/images/amenities/lab8.jpg`,
      ],
    },
    {
      name: "Microbiology Lab",
      description: `Microbiology Lab is equipped for culture studies, microscopy, and other microbiological techniques.`,
      images: [
        `${BASE}/arts_images/images/amenities/lab9.jpg`,
        `${BASE}/arts_images/images/amenities/lab10.jpg`,
      ],
    },
  ];

  const [activeLab, setActiveLab] = useState(0);

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-lg mb-12">
        <h1 className="text-4xl font-bold text-center">Laboratories</h1>
      </div>

      {/* Common Content */}
      <div className="bg-fuchsia-50 rounded-lg p-6 shadow-md text-gray-800">

        <p className="mb-4">
          The College provides world-class lab facilities for each department. 10 laboratories and one Language Laboratory are fully equipped with modern instruments to experience the research environment. The students are motivated to employ their minds in research work for their advancement. These Laboratories are adding feathers to the institute’s crown. Our college has an internet-connected modern computer lab with sufficient systems to enrich and update students’ knowledge.       
        </p>
        <p className="mb-4">
          To face the technological challenges, we provide our aspirants with a wide spectrum of latest well-equipped laboratories in all the Electronics, Computers, Visual Communication, and Biological research centres. These facilities help our students avoid capsule-based learning and, in turn, encourage in-depth analysis of subjects. The laboratories are designed to achieve parallel growth in theoretical and practical skills, keeping in mind the current developments.       
        </p>

      </div>
      
      {/* Lab Selector Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {labs.map((lab, idx) => (
          <button
            key={idx}
            className={`px-6 py-3 rounded-full font-semibold shadow-md transition 
              ${activeLab === idx
                ? "bg-fuchsia-800 text-white"
                : "bg-white text-fuchsia-700 border border-fuchsia-300 hover:bg-fuchsia-100"
              }`}
            onClick={() => setActiveLab(idx)}
          >
            {lab.name}
          </button>
        ))}
      </div>

      {/* Active Lab Details */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-3xl font-bold text-fuchsia-700 mb-4">
          {labs[activeLab].name}
        </h2>
        <p className="text-gray-700 mb-6">{labs[activeLab].description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {labs[activeLab].images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${labs[activeLab].name} ${idx + 1}`}
              className="w-full h-48 object-cover rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default Laboratory;
