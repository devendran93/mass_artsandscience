import {Link} from "react-router-dom";
import { motion as Motion } from 'framer-motion';

const ugCourses = [
  { name: "B.A., (English Literature)", link: "department/english" },
  { name: "B.A., (Defence and Strategic Studies)", link: "department/defence" },
  { name: "B.Com., (Computer Application)", link: "department/ug/bcom-ca" },
  { name: "B.B.A.,", link: "department/business-administration" },
  { name: "B.Com.,", link: "department/commerce" },
  { name: "B.C.A.,", link: "department/computer-application" },
  { name: "B.Sc., (Chemistry)", link: "department/chemistry" },
  { name: "B.Sc., (Bio-Chemistry)", link: "department/life-sciences" },
  { name: "B.Sc., (Bio-Technology)", link: "department/life-sciences" },
  { name: "B.Sc., (Microbiology)", link: "department/life-sciences" },
  { name: "B.Sc., (Mathematics)", link: "department/maths" },
  { name: "B.Sc., (Physics)", link: "department/physics" },
  { name: "B.Sc., (Computer Science)", link: "department/computer-science" },
  { name: "B.Sc., (Software Development)", link: "department/software-development" },
  { name: "B.Sc., (Information Technology)", link: "department/information-technology" },
  { name: "B.Sc., (Artificial Intelligence & Machine Learning)", link: "department/ai" }
];

const pgCourses = [
  { name: "M.A., (English Literature)", link: "department/english" },
  { name: "M.Com.,", link: "department/commerce" },
  { name: "M.C.A.,", link: "department/computer-application" },
  { name: "M.B.A.,", link: "department/business-administration" },
  { name: "M.Sc., (Computer Science)", link: "department/computer-science" },
  { name: "M.Sc., (Bio-Technology)", link: "department/life-sciences" },
  { name: "M.Sc., (Microbiology)", link: "department/life-sciences" },
  { name: "M.Sc., (Mathematics)", link: "department/maths" },
  { name: "M.Sc., (Chemistry)", link: "department/chemistry" }
];


const phdCourses = [
  { name: "Ph.D., (Computer Science)", link: "department/computer-science" },
  { name: "Ph.D., (Management)", link: "department/business-administration" },
  { name: "Ph.D., (English)", link: "department/english" },
];

const dipCourses = [
  { name: "DMLT (Diploma in Medical Laboratory Technology) ", link: "department/dmlt" },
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
            className="bg-fuchsia-200 shadow-xl rounded-lg p-6 border-l-4 border-fuchsia-900"
          >
            <h3 className="text-2xl font-semibold text-blue-600 mb-4">UG Courses</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {ugCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-blue-500 transition-all text-justify"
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
            className="bg-fuchsia-200 shadow-xl rounded-lg p-6 border-l-4 border-fuchsia-900"
          >
            <h3 className="text-2xl font-semibold text-purple-600 mb-4">PG Courses</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {pgCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-purple-500 transition-all text-justify"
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
                  className="text-lg text-gray-700 hover:text-purple-500 transition-all text-justify"
                >
                  <Link to={course.link} className="block py-2">{course.name}</Link>
                </Motion.li>
              ))}
            </Motion.ul>

            <h3 className="text-2xl font-semibold text-purple-600 mb-4 mt-2">Diploma Course</h3>
            <Motion.ul initial="hidden" whileInView="visible" variants={listVariants}>
              {dipCourses.map((course, index) => (
                <Motion.li
                  key={index}
                  variants={listVariants}
                  className="text-lg text-gray-700 hover:text-purple-500 transition-all text-justify"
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
