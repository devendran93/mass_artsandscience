import { Link } from "react-router-dom";

const departments = [
  {
    name: "PG & Research Department of English",
    link: "/department/english",
    courses: [
      "B.A., (English)",
      "M.A., (English)",
      "Ph.D., (English)",
    ],
  },
  {
    name: "PG & Research Department of Computer Science",
    link: "/department/computer-science",
    courses: [
      "B.Sc., (Computer Science)",
      "M.Sc., (Computer Science)",
      "Ph.D., (Computer Science)",
    ],
  },
  {
    name: "PG & Research Department of Management",
    link: "/department/business-administration",
    courses: [
      "BBA., (Business Administration)",
      "MBA., (Business Administration)",
      "Ph.D., (Management)",
    ],
  },
  {
    name: "PG Department of Computer Application",
    link: "/department/computer-application",
    courses: ["BCA., (Computer Application)", "MCA., (Computer Application)"],
  },
  {
    name: "PG Department of Commerce",
    link: "/department/commerce",
    courses: ["B.Com., (Commerce)", "M.Com., (Commerce)"],
  },
  {
    name: "PG Department of Life Sciences",
    link: "/department/life-sciences",
    courses: [
      "B.Sc., (Bio-Technology)",
      "M.Sc., (Bio-Technology)",
      "B.Sc., (Microbiology)",
      "M.Sc., (Microbiology)",
      "B.Sc., (Bio-Chemistry)",
    ],
  },
  {
    name: "PG Department of Chemistry",
    link: "/department/chemistry",
    courses: ["B.Sc., (Chemistry)", "M.Sc., (Chemistry)"],
  },
  {
    name: "PG Department of Mathematics",
    link: "/department/maths",
    courses: ["B.Sc., (Mathematics)", "M.Sc., (Mathematics)"],
  },
  {
    name: "Department of Defence & Strategic Studies",
    link: "/department/defence",
    courses: ["B.A., (Defence)"],
  },
  {
    name: "Department of Commerce (Computer Application)",
    link: "/department/bcom-ca",
    courses: ["B.Com., (Computer Application)"],
  },
  {
    name: "Department of Software Development",
    link: "/department/software-development",
    courses: ["B.Sc (Software Development)"],
  },
  {
    name: "Department of Information Technology",
    link: "/department/information-technology",
    courses: ["B.Sc (Information Technology)"],
  },
  {
    name: "Department of Artificial Intelligence and Machine Learning",
    link: "/department/ai",
    courses: ["B.Sc., (Artificial Intelligence and Machine Learning)"],
  },
  {
    name: "Department of Physics",
    link: "/department/physics",
    courses: ["B.Sc (Physics)"],
  },
  {
    name: "Diploma in Medical Laboratory Technology",
    link: "/department/dmlt",
    courses: ["DMLT"],
  },
];

export default function Departments() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 md:px-16">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        Departments
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept, index) => (
          <Link
            key={index}
            to={dept.link}
            className="block bg-white rounded-lg shadow border border-gray-200 overflow-hidden hover:shadow-lg transition"
          >
            {/* Header */}
            <div className="bg-teal-500 text-white px-4 py-2 font-semibold text-center">
              {dept.name}
            </div>

            {/* Course List */}
            <div className="p-4">
              <ul className="space-y-2 text-gray-700 list-disc list-inside">
                {dept.courses.map((course, i) => (
                  <li key={i}>{course}</li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
