import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience";

const PrincipalMsg = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="max-w-4xl w-full bg-fuchsia-100 border-4 border-fuchsia-400 rounded-2xl shadow-lg p-6 sm:p-10 md:p-12 lg:p-16">
        <Motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-grey-700 mb-6"
        >
        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
              <h1 className="text-4xl font-bold text-center">MASS College of Arts and Science </h1>
        </div>
        </Motion.h1>

        <Motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-6"
        >
          <img
            src= {`${BASE}/arts_images/staff/Saravanan_K.jpg`}
            alt="Principal"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-cover rounded-full border-4 border-blue-500 shadow-lg"
          />
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-gray-700 text-center leading-relaxed text-sm sm:text-base"
        >
          <div className="mt-6 text-center">
            <p className="font-bold text-base sm:text-lg">Dr. K.Saravanan, (Principal)</p>
            <p className="text-sm text-gray-500 mb-3">M.Com., NET., M.B.A. NET, M.A(English)., MSW., M.A(Education)., M.A(Psychology)., PGDCM., M.Phil., B.Ed., Ph.D.,</p>
          </div>
          <p className="mb-4">
            <strong>"Welcome to MASS College of Arts and Science"</strong> <br />MASS Group of Institution,Kumbakonam is committed to working together to provide a safe, positive, and supportive learning environment to ensure the academic success of all students.We value the diversity of our students and believe in offering the opportunity to reach their full potential through a rigorous curriculam. We are committed to best practices and strategies that address individual needs, continuous improvement and provide guidance to help students become self-directed, life-long learners, critical thinkers and responsible citizens.

              We have an exceptional teaching and support staffs that are dedicated to ensure success of each and every student. We look forward working together for a successful new academic year with great achievement for all of our students. I look forward to personally meeting you all soon and I am confident that you will find a course to meet your needs and that you will be one of the many students to join us here at MASS Group of Institution , Kumbakonam. Best wishes.
          </p>

        </Motion.div>
      </div>
    </section>
  );
};

export default PrincipalMsg;
