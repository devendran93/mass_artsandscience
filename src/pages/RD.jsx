import { motion as Motion } from "framer-motion";

const Convenors = [
  { name: "Dr. R. Mathialagan", role: "Convenor" },
  { name: "Dr. V. Mathangi", role: "Co-Convenor" },
  { name: "Mrs. G. Suriya", role: "Co-Convenor" },
];

const RD = () => {
  return (
    <div className="bg-gradient-to-br from-fuchsia-100 to-fuchsia-200 min-h-screen p-10 text-gray-800">
      <Motion.h1
        className="text-5xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
              <h1 className="text-4xl font-bold text-center">Research & Development Center</h1>
        </div>        
      </Motion.h1>

      <div className="max-w-5xl mx-auto bg-white text-gray-900 p-6 rounded-2xl shadow-lg">
        <Motion.h2
          className="text-3xl font-semibold text-center mb-6 text-purple-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Vision
        </Motion.h2>
        <p className="text-lg text-center italic mb-6">
          "To be the Institution of Choice in Collaborative and Innovative Research of Sustainable Value to Society."
        </p>

        <Motion.h2
          className="text-3xl font-semibold text-center mb-6 text-blue-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Mission
        </Motion.h2>
        <p className="text-lg text-center italic mb-6">
          "To Promote a Climate of Support in Collaborative and Innovative Research for all Stakeholders of the Research Community."
        </p>
      </div>

      {/* Convenors Section */}
      <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {Convenors.map((person, index) => (
          <Motion.div
            key={index}
            className="bg-white text-center p-5 rounded-xl shadow-xl transform hover:scale-105 transition duration-500"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-800">{person.name}</h3>
            <p className="text-md text-purple-500 font-medium">{person.role}</p>
          </Motion.div>
        ))}
      </div>

      {/* Objectives Section */}
      <Motion.div
        className="max-w-4xl mx-auto bg-white text-gray-900 p-6 rounded-2xl shadow-lg mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <h2 className="text-3xl font-semibold text-center mb-6 text-green-600">Objectives</h2>
        <ul className="space-y-3">
          <li className="flex items-center space-x-2">
            <span className="text-green-500 text-lg">✔</span>
            <p>Foster innovation through research among students and faculty.</p>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-500 text-lg">✔</span>
            <p>Provide state-of-the-art infrastructural support for collaborative research.</p>
          </li>
          <li className="flex items-center space-x-2">
            <span className="text-green-500 text-lg">✔</span>
            <p>Generate sustainable value for society through high-quality research.</p>
          </li>
        </ul>
      </Motion.div>
    </div>
  );
};

export default RD;
