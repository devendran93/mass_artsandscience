import React from "react";

const BASE = "/mass_artsandscience";

const Laboratory = () => {
  const labs = [
    "Computer Lab",
    "Physics Lab",
    "Chemistry Lab",
    "Biochemistry Lab",
    "Microbiology Lab",
  ];

  return (
    <div className="max-w-7xl p-6 justify-self-center">
      {/* Section Header */}
      <h1 className="text-4xl font-extrabold text-center text-indigo-800 mb-6 tracking-wide">
        🔬 Laboratories
      </h1>

      {/* Description */}
      <p className="text-md text-justify text-gray-900 mb-4 leading-relaxed font-medium">
        The College provides world-class lab facilities for each department. 10 laboratories and one Language Laboratory are fully equipped with modern instruments to experience the research environment. The students are motivated to employ their minds in research work for their advancement. These Laboratories are adding feathers to the institute’s crown. Our college has an internet-connected modern computer lab with sufficient systems to enrich and update students’ knowledge.
      </p>

      {/* Lab Facilities */}
      <p className="text-md text-justify text-gray-900 mb-6 leading-relaxed font-semibold">
        To face the technological challenges, we provide our aspirants with a wide spectrum of latest well-equipped laboratories in all the Electronics, Computers, Visual Communication, and Biological research centres. These facilities help our students avoid capsule-based learning and, in turn, encourage in-depth analysis of subjects. The laboratories are designed to achieve parallel growth in theoretical and practical skills, keeping in mind the current developments.
      </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <img
            src={`${BASE}/arts_images/images/amenities/lab1.jpg`}
            alt="Library 1"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lab2.jpg`}
            alt="Library 2"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lab3.jpg`}
            alt="Library 3"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lab4.jpg`}
            alt="Library 4"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
        </div>

      {/* Table for Lab List */}
      <h2 className="text-2xl font-semibold text-indigo-900 mt-6 mb-4">🧪 Available Laboratories</h2>
      <div className="overflow-x-auto mt-4 rounded-lg shadow-lg">
        <table className="w-full text-left border-collapse table-auto bg-white">
          <thead>
            <tr className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
              <th className="p-4 font-semibold text-lg border-b border-gray-300">Labs</th>
            </tr>
          </thead>
          <tbody>
            {labs.map((lab, index) => (
              <tr key={index} className={`hover:bg-indigo-100 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}>
                <td className="p-4 border-b border-gray-300 text-gray-700 font-medium">{lab}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Laboratory;
