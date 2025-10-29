import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience";

const companies = [
  { imgSrc: "/arts_images/images/recruiters/tata.png" },
  { imgSrc: "/arts_images/images/recruiters/wipro.png" },
  { imgSrc: "/arts_images/images/recruiters/sify.png" },
  { imgSrc: "/arts_images/images/recruiters/niven.png" },
  { imgSrc: "/arts_images/images/recruiters/sbi.png" },
  { imgSrc: "/arts_images/images/recruiters/zoho.png" },
  { imgSrc: "/arts_images/images/recruiters/tcs.png" },
];


const Placement = () => {
  return (
    <div className="min-h-screen md:p-10">
      <div className="max-w-7xl mx-auto bg-fuchsia-100 space-y-10 p-8">

        {/* Header */}
        <Motion.header
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
              <h1 className="text-4xl font-bold text-center">Placement and Training</h1>
        </div>
        </Motion.header>

        {/* Placement Overview Section */}
        <Motion.section
          className="bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Overview</h2>
          <p className="mt-4 font-medium md:text-lg text-black">
            MASS College of Arts and Science, Kumbakonam offers excellent placement facilities to students. The placement cell coordinates with companies to send job offers, and we provide pre-placement training focused on soft skills and interview preparation.
          </p>
        </Motion.section>

        
        {/* Placement In-charge & Additional Convenor Section */}
        <Motion.section
          className="bg-white bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Placement Cell</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-xl font-semibold text-black">Placement Convenor</h3>
              <p className="mt-2 text-lg font-medium text-gray-700">Mr. R. Vithish Kumar</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-xl font-semibold text-black">Additional Convenor</h3>
              <p className="mt-2 text-lg font-medium text-gray-700">Mr. K. Vimalanathan</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-xl font-semibold text-black">Additional Convenor</h3>
              <p className="mt-2 text-lg font-medium text-gray-700">Mrs. S. Geetha</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-xl font-semibold text-black">Additional Convenor</h3>
              <p className="mt-2 text-lg font-medium text-gray-700">Mr. D. Sivanandam</p>
            </div>
          </div>
        </Motion.section>

        {/* Placement Procedure Section */}
        <Motion.section
          className="bg-white bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Procedure</h2>
          <p className="mt-4 font-medium md:text-lg text-black">
            The placement cell works closely with companies to share relevant job details. Students are encouraged to sign up for placement after reviewing the Job Announcement Form (JAF). The companies then shortlist students based on their resumes.
          </p>
        </Motion.section>

        {/* Pre Placement Training Section */}
        <Motion.section
          className="bg-white bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Pre-Placement Training</h2>
          <p className="mt-4 font-medium md:text-lg text-black">
            Our pre-placement training focuses on grooming students with essential soft skills, personality development, and industry-specific training to help them excel during interviews.
          </p>
        </Motion.section>

        {/* Recruiters Section */}
        <Motion.section
          className="bg-white bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Our Recruiters</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mt-6">
            {companies.map((company, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-lg transform transition-all hover:scale-105">
                <img src={`${BASE}${company.imgSrc}`} alt="Company Logo" className="w-full h-24 object-contain" />
              </div>
            ))}
          </div>
        </Motion.section>

        {/* Infrastructure and Facilities Section */}
        <Motion.section
          className="bg-white bg-gradient-to-br from-fuchsia-300 to-blue-200 p-8 rounded-lg shadow-md transform transition-all hover:scale-105"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Infrastructure and Facilities</h2>
          <p className="mt-4 font-medium md:text-lg text-black">
            Our college best state-of-the-art is infrastructure with fully equipped computer labs, spacious auditoriums, and other essential facilities for conducting online aptitude tests and pre-placement talks.
          </p>
        </Motion.section>
      </div>
    </div>
  );
};

export default Placement;
