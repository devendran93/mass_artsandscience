import {Link} from "react-router-dom";
import { motion as Motion } from 'framer-motion';

const ugCourses = [
  { name: "B.A., (English Literature)", link: "department/ug/ba-english" },
  { name: "B.A., (Defence and Strategic Studies)", link: "department/ug/ba-defence" },
  { name: "B.Com., (Computer Application)", link: "department/ug/bcom-ca" },
  { name: "B.B.A.,", link: "department/ug/bba" },
  { name: "B.Com.,", link: "department/ug/bcom" },
  { name: "B.C.A.,", link: "department/ug/bca" },
  { name: "B.Sc., (Chemistry)", link: "department/ug/bsc-chemistry" },
  { name: "B.Sc., (Bio-Chemistry)", link: "department/ug/bsc-bio-chemistry" },
  { name: "B.Sc., (Bio-Technology)", link: "department/ug/bsc-tech" },
  { name: "B.Sc., (Microbiology)", link: "department/ug/bsc-micro" },
  { name: "B.Sc., (Maths)", link: "department/ug/bsc-mathematics" },
  { name: "B.Sc., (Physics)", link: "department/ug/bsc-physics" },
  { name: "B.Sc., (Computer Science)", link: "department/ug/bsc-computer-science" },
  { name: "B.Sc., (Software Development)", link: "department/ug/bsc-software-development" },
  { name: "B.Sc., (Information Technology)", link: "department/ug/bsc-information-technology" },
  { name: "B.Sc., (Artificial Intelligence & Machine Learning)", link: "department/ug/bsc-ai" }
];

const pgCourses = [
  { name: "M.A., (English Literature)", link: "department/pg/ma-english" },
  { name: "M.Com.,", link: "department/pg/mcom" },
  { name: "M.C.A.,", link: "department/pg/mca" },
  { name: "M.B.A.,", link: "department/pg/mba" },
  { name: "M.Sc., (Computer Science)", link: "department/pg/msc-computer-science" },
  { name: "M.Sc., (Bio-Technology)", link: "department/pg/msc-biotech" },
  { name: "M.Sc., (Microbiology)", link: "msc-micro" },
  { name: "M.Sc., (Maths)", link: "department/pg/msc-mathematics" },
  { name: "M.Sc., (Chemistry)", link: "department/pg/msc-chemistry" }
];


const phdCourses = [
  { name: "M.Phil., (Management)", link: "research/mphil-management" },
  { name: "Ph.D., (Computer Science)", link: "research/phd-computer-science" },
  { name: "Ph.D., (Management)", link: "research/phd-management" },
  { name: "Ph.D., (English)", link: "research/phd-english" },
];
const listVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2, staggerChildren: 0.01 } },
};

const Courses = () => {
  return (
    <section className="relative w-full py-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Courses</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* UG Courses */}
          <Motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring",}}
            className="bg-[#d6f1f5] shadow-xl rounded-lg p-6 border-l-4 border-[#0B2E33]"
          >
            <h3 className="text-2xl font-semibold text-blue-600 mb-4">UG Courses</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {ugCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-blue-500 transition-all"
                >
                  <Link to={course.link} className="block py-2">{course.name}</Link>
                </Motion.li>
              ))}
            </Motion.ul>
          </Motion.div>

          {/* PG Courses */}
          <Motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring",}}
            className="bg-[#d6f1f5] shadow-xl rounded-lg p-6 border-l-4 border-[#0B2E33]"
          >
            <h3 className="text-2xl font-semibold text-purple-600 mb-4">PG Courses</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {pgCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-purple-500 transition-all"
                >
                  <Link to={course.link} className="block py-2">{course.name}</Link>
                </Motion.li>
              ))}
            </Motion.ul>


            <h3 className="text-2xl font-semibold text-purple-600 mb-4 mt-2">Ph.D Courses</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {phdCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-purple-500 transition-all"
                >
                  <Link to={course.link} className="block py-2">{course.name}</Link>
                </Motion.li>
              ))}
            </Motion.ul>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default Courses;
