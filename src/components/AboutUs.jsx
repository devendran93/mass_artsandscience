import { motion as Motion } from 'framer-motion';

export default function AboutUs() {
  return (
    <section className="bg-gray-100 relative w-full flex items-center justify-center py-8 px-6">
      {/* Container */}
      <div className="relative max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* Left Side: Image */}
        <Motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <img
            src="../mass_artsandscience2/arts_images/images/clg.jpg"
            alt="College"
            className="w-full h-auto rounded-lg border shadow-lg"
          />
        </Motion.div>

        {/* Right Side: Content */}
        <Motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-[#0B2E33] space-y-4"
        >
          <h2 className="text-3xl font-bold">MASS College of Arts and Science</h2>
          <p className="text-md text-justify font-medium leading-relaxed">
            MASS College of Arts and Science is situated on the Chennai National Highway, 11km from Kumbakonam in a serene environment. Run by the M.A.S. Subbaiah Chettiar Educational and Charitable Trust, this co-educational institution spans 42,000 sq.ft., providing a state-of-the-art learning environment with spacious classrooms and well-equipped laboratories.
          </p>
          <p className="text-md text-justify font-medium leading-relaxed">
            The college is led by an academically qualified and experienced principal, supported by a team of dedicated professors. A well-equipped digitalized library with a knowledge resource center serves both students and faculty, enhancing intellectual development.
          </p>
        </Motion.div>
      </div>
    </section>
  );
}
