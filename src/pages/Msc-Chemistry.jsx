import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

const BASE = "/mass_artsandscience2";

const tabs = [
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "events", label: "Events", icon: CalendarDaysIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "infrastructure", label: "Infrastructure", icon: BuildingOfficeIcon },
];

const staffData = [
  { name: "Mrs. Devika. K", position: "Asst. Prof.  & HOD-i/c ", qualification: "M.Sc., M.Ed., M.Phil., M.A., (Education)" },
];

const MscChemistry = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
             The Department of Chemistry was established with a vision to provide high-quality education and foster innovative research in the field of chemical sciences.
             The department is committed to nurturing a passion for chemistry among students through a curriculum that balances theoretical knowledge with practical skills.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              With well-qualified faculty members and modern laboratory facilities, the department offers both Undergraduate (B.Sc. Chemistry) and Postgraduate (M.Sc. Chemistry) programs that are regularly updated to align with current scientific advancements and industry demands. The department also supports research activities and provides guidance for students aspiring to pursue Ph.D. studies and careers in academia, research, or industry.
              Our faculty members are actively engaged in research across various branches of chemistry including organic, inorganic, physical, analytical, environmental, and industrial chemistry. The department emphasizes interdisciplinary learning and encourages collaborations with other institutions and industries.
            </p>
          </>
        );

        case "courses":
          return (
            <>
              <h2 className="text-3xl font-bold text-sky-700 mb-6 flex items-center gap-2">
                <i className="fas fa-book text-sky-500"></i> Our Courses
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {/* UG Courses */}
                <div className="bg-white border-l-4 border-sky-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-sky-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-graduate"></i> UG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>B.Sc (Chemistry)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Sc (Chemistry)</li>
                  </ul>
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                    <li>M.Sc. in Chemistry</li>
                    <li>M.Sc. in Biochemistry</li>
                    <li>MCA (Master of Computer Applications)</li>
                    <li>MBA (Master of Business Administration)</li>
                    <li>Diploma in Medical Laboratory Technique</li>
                    <li>Diploma in Food Technology</li>
                    <li>Ph.D. in related scientific disciplines</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Agricultural Chemist</li>
                  <li>Analytical Chemist</li>
                  <li>Biochemist</li>
                  <li>Chemical Manufacturing Professional</li>
                  <li>Cosmetic Industry Expert</li>
                  <li>Environmental Chemist</li>
                  <li>Food Chemist</li>
                  <li>Instrumentation Specialist</li>
                  <li>Medicinal Chemist</li>
                  <li>Geochemist</li>
                  <li>Petroleum Chemist</li>
                  <li>Pharmaceutical Chemist</li>
                  <li>Polymer Chemist</li>
                  <li>Medical Representative</li>
                  <li>Forensic Scientist</li>
                  <li>Occupational Health and Safety Specialist</li>
                  <li>Science Journalist</li>
                  <li>Academic / Research Scientist</li>
                  <li>School Teacher</li>
                  <li>Entrepreneur</li>
                </ul>
              </div>
            </>
          );

      case "staff":
        return (
          <>
            <h2 className="text-3xl text-center font-semibold mb-4 text-sky-700">Faculty</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-md overflow-hidden font-medium">
                <thead className="bg-sky-100 text-sky-800">
                  <tr>
                    <th className="px-4 py-2 text-left border-b">Name</th>
                    <th className="px-4 py-2 text-left border-b">Position</th>
                    <th className="px-4 py-2 text-left border-b">Qualification</th>
                  </tr>
                </thead>
                <tbody>
                  {staffData.map((staff, idx) => (
                    <tr key={idx} className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-sky-50`}>
                      <td className="px-4 py-2 border-b">{staff.name}</td>
                      <td className="px-4 py-2 border-b">{staff.position}</td>
                      <td className="px-4 py-2 border-b">{staff.qualification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );

      case "events":
        return (
          <>
            <h2 className="text-3xl text-center font-bold text-sky-700 mb-4">Our Events</h2>
            <div className="grid md:grid-cols-2 gap-6">
              
              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/chemexpo1.jpg`} alt="CHEM EXPO 2K24" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">CHEM EXPO 2K24</h3>
                    <p className="text-gray-600 text-sm mt-1">16 July 2024</p>
                    <p className="text-gray-700 mt-2">
                      CHEM EXPO 2K24 is a flagship event of the Chemistry Department showcasing innovative experiments, creative projects, and scientific demonstrations. The expo aims to spark curiosity, promote practical learning, and highlight the real-world applications of chemistry through interactive displays, workshops, and student-led innovations.
                    </p>
                  </div>
                </div>
              </Link>

              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/phyto1.jpg`} alt="Phyto-Chemical Studies and Their Applications" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">Phyto-Chemical Studies and Their Applications</h3>
                    <p className="text-gray-600 text-sm mt-1">02 February 2024</p>
                    <p className="text-gray-700 mt-2">
                      This event highlights the study of naturally occurring chemical compounds in plants and their wide range of applications in medicine, agriculture, and industry. It will cover extraction methods, analytical techniques, and real-world uses of phytochemicals in developing sustainable and health-promoting solutions.
                    </p>
                  </div>
                </div>
              </Link>
                  
              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/female1.jpg`} alt="Female Empowerment Movement of India – by Femi Healthcare" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">Female Empowerment Movement of India – by Femi Healthcare</h3>
                    <p className="text-gray-600 text-sm mt-1">11 August 2023</p>
                    <p className="text-gray-700 mt-2">
                      This event focuses on promoting women’s health, education, and leadership opportunities across India. Organized by Femi Healthcare, the program will feature inspiring talks, awareness sessions, and interactive discussions aimed at empowering women to achieve their fullest potential, both personally and professionally.
                    </p>
                  </div>
                </div>
              </Link>
                  
              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/emerging1.jpg`} alt="Emerging Trends in Crystal Growth and Chemi-Informatics" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">Emerging Trends in Crystal Growth and Chemi-Informatics</h3>
                    <p className="text-gray-600 text-sm mt-1">11 August 2017</p>
                    <p className="text-gray-700 mt-2">
                      This session will explore the latest advancements in crystal growth techniques and the rapidly evolving field of chemi-informatics. Participants will gain insights into cutting-edge research, practical applications in material science, and the role of data-driven approaches in chemical analysis and innovation.
                    </p>  
                  </div>
                </div>
              </Link>
              
            </div>
          </>
        );

      case "mission":
        return (
          <>
            {/* Vision */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Vision</h3>
              <p className="font-semibold text-gray-700 text-justify">
                To create a vibrant academic and research environment that advances the frontiers of chemistry and interdisciplinary sciences, equipping learners with knowledge and innovation for a better future.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 mb-3 space-y-1 font-medium text-justify">
                  <li>Deliver transformative education in chemical sciences.</li>
                  <li>Strengthen partnerships with industry and global research institutions.</li>
                  <li>Foster a culture of innovation and lifelong learning through alumni and expert engagement.</li>
                  <li>Empower faculty and students to collaboratively address the scientific and technological needs of society.</li>
                </ul>
              </p>
            </div>
          </>
        );

        case "infrastructure":
        return (
          <>
            {/* Infrastructure */}
            <div className="mt-10">
              <h3 className="text-2xl font-bold text-sky-700 mb-6 flex items-center gap-2">
                <i className="fas fa-university text-sky-500"></i> Infrastructure
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Laboratory",
                    desc: "The Chemistry Laboratory is fully equipped with modern apparatus, chemicals, and safety equipment to conduct a wide range of experiments in Organic, Inorganic, and Physical Chemistry. Spacious working tables with individual burners, exhaust facilities, and well-ventilated surroundings ensure a safe and effective learning environment. Students are trained in handling titrations, qualitative analysis, preparation of chemical compounds, and other practicals that reinforce theoretical concepts. The lab strictly follows safety measures and provides fire extinguishers, first-aid kits, and protective gear for students. It helps in developing analytical skills, precision, and a scientific approach among learners."
                  },
                  {
                    title: "Multipurpose Hall",
                    desc: "The multipurpose hall is used for seminars, workshops, cultural activities, and guest lectures. It is spacious, equipped with audiovisual facilities, and can accommodate large gatherings, creating a vibrant learning atmosphere."
                  },
                  {
                    title: "Classrooms",
                    desc: "Classrooms are well-ventilated, comfortable, and furnished with modern teaching aids. Smart boards and projectors are provided to support effective learning and teacher-student interaction."
                  },
                ].map((infra, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <svg
                        className="w-6 h-6 text-sky-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <h4 className="text-lg font-semibold text-sky-700">
                        {infra.title}
                      </h4>
                    </div>
                    <p className="text-gray-700 font-medium leading-relaxed text-justify">{infra.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white py-10 px-4">
      <div className="max-w-8xl mx-auto bg-white">
        <h1 className="text-white text-center text-3xl font-bold py-6 bg-teal-900">
          PG Department of Chemistry
        </h1>

        <div className="flex flex-col md:flex-row">
          {/* Tabs */}
          <div className="flex flex-wrap md:flex-col bg-teal-900 border-b md:border-b-0 md:border-r border-gray-200">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 text-sm sm:text-xl px-10 py-3 w-1/2 md:w-full justify-center md:justify-start border-b md:border-b-0 border-r md:border-r-0 border-gray-200 transition ${
                  activeTab === id
                    ? "bg-teal-500 text-white"
                    : "text-white hover:bg-teal-500"
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 flex-1 animate-fade">{getContent()}</div>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        .animate-fade {
          animation: fadeIn 0.4s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default MscChemistry;
