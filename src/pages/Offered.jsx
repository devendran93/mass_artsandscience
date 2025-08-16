import React from "react";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    category: "Undergraduate (UG) Courses",
    list: [
      { name: "B.A. English", path: "/department/ug/ba-english" },
      { name: "B.A. Defence", path: "/department/ug/ba-defence" },
      { name: "B.Sc. Mathematics", path: "/department/ug/bsc-mathematics" },
      { name: "B.Sc. Chemistry", path: "/department/ug/bsc-chemistry" },
      { name: "B.Sc. Microbiology", path: "/department/ug/bsc-micro" },
      { name: "B.Sc. Bio-Technology", path: "/department/ug/bsc-biotech" },
      { name: "B.Sc. Bio-Chemistry", path: "/department/ug/bsc-bio-chemistry" },
      { name: "B.Sc. Information Technology", path: "/department/ug/bsc-information-technology" },
      { name: "B.Sc. Computer Science", path: "/department/ug/bsc-computer-science" },
      { name: "B.Sc. Software Development", path: "/department/ug/bsc-software-development" },
      { name: "B.Sc. Artificial Intelligence & Machine Learning", path: "/department/ug/bsc-ai" },
      { name: "BCA", path: "/department/ug/bca" },
      { name: "BBA", path: "/department/ug/bba" },
      { name: "B.Com CA", path: "/department/ug/bcom-ca" },
      { name: "B.Com", path: "/department/ug/bcom" },
      { name: "B.Sc. Physics", path: "/department/ug/bsc-physics" },
    ],
  },
  {
    category: "Postgraduate (PG) Courses",
    list: [
      { name: "MCA", path: "/department/pg/mca" },
      { name: "MBA", path: "/department/pg/mba" },
      { name: "M.Com", path: "/department/pg/mcom" },
      { name: "M.Com CA", path: "/department/pg/mcom-ca" },
      { name: "M.Sc. Computer Science", path: "/department/pg/msc-computer-science" },
      { name: "M.Sc. Bio-Technology", path: "/department/pg/msc-biotech" },
      { name: "M.Sc. Micro Biology", path: "/department/pg/msc-micro" },
      { name: "M.Sc. Chemistry", path: "/department/pg/msc-chemistry" },
      { name: "M.Sc. Mathematics", path: "/department/pg/msc-mathematics" },
      { name: "M.A. English", path: "/department/pg/ma-english" },
    ],
  },
  {
    category: "Research Programmes",
    list: [
      { name: "M.Phil., Management", path: "/research/mphil-management" },
      { name: "Ph.D., Computer Science", path: "/research/phd-computer-science" },
      { name: "Ph.D., Management", path: "/research/phd-management" },
      { name: "Ph.D., English", path: "/research/phd-english" },
    ],
  },
];

export default function Offered() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
          Courses Offered
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-blue-400"
              data-aos="fade-up"
            >
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-8 h-8 text-purple-600" />
                <h2 className="text-xl font-semibold text-gray-800">
                  {course.category}
                </h2>
              </div>
              <ul className="space-y-2 text-gray-600">
                {course.list.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.path}
                      className="flex items-center gap-2 hover:text-blue-600 transition group"
                    >
                      <span className="w-2 h-2 bg-blue-400 rounded-full group-hover:scale-125 transition"></span>
                      <span className="underline-offset-4 group-hover:underline">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
