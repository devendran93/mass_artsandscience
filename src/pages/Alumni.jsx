import { motion as Motion } from "framer-motion";

const Alumni = () => {
  return (
    <div className=" max-w-7xl bg-white justify-self-center text-justify">
      {/* Container with max width and a white background */}
      <div className="mx-auto p-8 rounded-3xl  relative z-10">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Alumni Association</h1>
      </div>

        {/* Vision Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Vision</h2>
          <ul className="list-disc list-inside text-gray-700 font-semibold space-y-2">
            <li>To act as a bridge among the students, management, staff, and alumni of MASS College of Arts & Science for mutual benefit and synergy.</li>
            <li>To build a better interaction through application of strengths and resources of alumni, students, and staff to improve the quality of society.</li>
            <li>To actively work for relationships among the alumni for their career growth.</li>
          </ul>
        </section>

        {/* Mission Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Mission</h2>
          <ul className="list-disc list-inside text-gray-700 font-semibold space-y-2">
            <li>To promote a lifelong relation and to act as a forum for exchange of information among its members.</li>
            <li>To maintain and cultivate among alumni a sentiment of affection and regard for one another and attachment with MASS College of Arts & Science Alumni.</li>
            <li>To provide career development and guidance.</li>
          </ul>
        </section>

        {/* About Us Section */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
          <p className="text-gray-700 font-semibold">
            The Alumni Association was formally inaugurated on <strong>27th December 2014</strong>, with its first four batches. 
            It is administered by an Alumni Committee and actively promotes interactions among alumni, staff, and management.
            The association not only supports alumni but also contributes to achieving the college's vision and mission.
            The Alumni Association plays a vital role in enhancing students' knowledge through career guidance and employability discussions.
            Alumni share insights on technical skills required in various domains and provide information on the companies they work for,
            helping students prepare for their future careers.
          </p>
        </section>

        {/* Animated Contact Us Section */}
        <Motion.section
          className="mb-8 p-8 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-lg shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          
          {/* Hoverable Contact Card */}
          <Motion.div
            className="p-6 rounded-lg bg-white text-gray-800 shadow-lg border-2 border-gray-200"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xl font-bold">Mr. T. Gugan M.C.A.,</p>
            <p className="text-lg">General Secretary, Alumni Association</p>
            <p className="text-lg">MASS College of Arts & Science, Kumbakonam</p>
            <p>
              Email:{" "}
              <a
                href="mailto:mascalumniassociation@gmail.com"
                className="text-blue-600 font-semibold underline hover:text-blue-800 transition duration-300"
              >
                mascalumniassociation@gmail.com
              </a>
            </p>
          </Motion.div>
        </Motion.section>
      </div>

      {/* Decorative Background Pattern */}
    </div>
  );
};

export default Alumni;
