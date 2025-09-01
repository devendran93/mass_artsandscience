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
  { id: "infrastructure", label: "Facilities", icon: BuildingOfficeIcon },
];

const staffData = [
{ name: "Mrs. Revathi. R", position: "HOD Incharge / Computer Science", qualification: "MCA., M.Phil., M.E., NET" },
{ name: "Mrs. Nandhini A", position: "Asst. Prof. of Computer Science", qualification: "M.Sc (CS)" },
{ name: "Mrs. Nisha Jerlin Robert", position: "Asst. Prof. of Computer Science", qualification: "MCA" },
];

const MSCCS = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
              <p className="text-gray-700 mb-3 font-medium text-justify">
                The <strong>Bachelor of Science in Computer Science (M.Sc. CS)</strong>{" "}
                Department of <strong>MASS College of Arts & Science</strong> was
                established in <strong>2008–2009 with an intake of 30</strong>. The
                department offers a three-year undergraduate program designed to provide
                students with a strong foundation in algorithms, programming, database
                management, operating systems, computer networks, and emerging
                technologies.
              </p>
              <p className="text-gray-700 mb-3 font-medium text-justify">
                Computer Science is a rapidly growing discipline that combines theory
                and practical applications of computing. Graduates of the{" "}
                <strong>B.Sc. Computer Science</strong> program are well-prepared for
                careers in <strong>software development, system analysis, data science,
                networking, artificial intelligence, research, and IT management</strong>.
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
                    <li>B.Sc (Computer Science)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Sc (Computer Science)</li>
                  </ul>
                </div>

                {/* Research Courses */}
                <div className="bg-white border-l-4 border-purple-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-purple-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-microscope"></i> Research
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>Ph.D – Computer Science</li>
                  </ul>
                </div>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.E. / M.Tech in Computer Science / IT</li>
                  <li>MBA in Systems / Analytics</li>
                  <li>Ph.D in Advanced Computing</li>
                  <li>International Certifications (AWS, GCP, Azure, etc.)</li>
                </ul>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Software Developer</li>
                  <li>System Analyst</li>
                  <li>Web Designer / UI-UX Designer</li>
                  <li>IT Support Specialist</li>
                  <li>Database Administrator</li>
                  <li>Project Manager</li>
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
                <img src={`${BASE}/arts_images/events/networksecurity1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Network Security</h3>
                  <p className="text-gray-600 text-sm mt-1">4 March 2024</p>
                  <p className="text-gray-700 mt-2">
                    Department of Computer Application has organized one day Seminar on "Network Security" and successfully conducted the event.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/careercarnival1.jpg`} alt="Event 2" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Career Carnival: A Festival of Future</h3>
                  <p className="text-gray-600 text-sm mt-1">01 March 2024</p>
                  <p className="text-gray-700 mt-2">
                    17 students from Department of Computer Science participated in the competition and did their best. And we are glad to announce that I. AJAY from II BCA won the First prize in Macro photography.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/techno1.jpg`} alt="Event 3" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Techno Exhibit 2K24</h3>
                  <p className="text-gray-600 text-sm mt-1">02 September 2024 - 03 September 2024</p>
                  <p className="text-gray-700 mt-2">
                    PG DEPARTMENTNOF COMPUTER APPLICATION organize the programme on the title ‘TECHNO EXHIBITS 2K24’.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/intercollege1.jpg`} alt="Event 4" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Intercollege Event</h3>
                  <p className="text-gray-600 text-sm mt-1">21 February 2025</p>
                  <p className="text-gray-700 mt-2">
                    Our Department students are participated and won the medals, received certificate from Inter-College Event .
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/conference1.jpg`} alt="Event 5" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">4th International Conference</h3>
                  <p className="text-gray-600 text-sm mt-1">18 February 2025</p>
                  <p className="text-gray-700 mt-2">
                    Our Department students are participated and won the medals, received certificate from Inter-College Event.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/tamil1.jpg`} alt="Event 6" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Tamil University</h3>
                  <p className="text-gray-600 text-sm mt-1">27 February 2025</p>
                  <p className="text-gray-700 mt-2">
                    Our Department students are participated and won the medals, received certificate from Inter-College Event.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/scienceday1.jpg`} alt="Event 7" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">National Science Day</h3>
                  <p className="text-gray-600 text-sm mt-1">28 February 2025</p>
                  <p className="text-gray-700 mt-2">
                    Our Department Students Participated in our College event on ‘National Science Day’ Event.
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
              <p className="text-gray-700 font-medium text-justify">
                To fabricate world-class professionals who have outstanding analytical skills, communication skills,
                team building spirit, and the talent to work in a cross-cultural environment. To turn out quality IT
                professionals who can autonomously design, develop, and realize computer applications.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700 font-medium text-justify">
                The Department of Computer Science hunts for functioning through compassion with competence and
                novelty to attain outstanding standards of quality education by keeping pace with rapidly changing
                technologies and build manpower of international standards with potential of accepting innovative
                challenges.
              </p>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Objectives</h3>
              <p className="text-gray-700 font-medium text-justify">
                The programs offered by the department disclose eminence education for the students especially the poor,
                rural, the needy, and the underprivileged by providing new career opportunities in IT sector,
                educational institutions, banking, and government services.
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
                      title: "Well-Furnished Laboratories",
                      desc: "All laboratories such as Programming, Communication, and Research Labs are equipped with essential instruments and tools that meet the requirements of the Bharathidasan University curriculum."
                    },
                    {
                      title: "Computer Lab",
                      desc: "The Computer Lab is equipped with 100 modern workstations, 2 servers, and 2 printers along with all necessary software and peripherals as prescribed by Bharathidasan University, ensuring students get hands-on technical exposure."
                    },
                    {
                      title: "High-Speed Internet",
                      desc: "The department offers free high-speed internet facility with BSNL 10 Mbps RF connectivity. This supports research, online learning, and project development for both students and faculty."
                    },
                    {
                      title: "Portable Projector Facility",
                      desc: "The laboratories are also equipped with portable projectors to make lab sessions more interactive and effective by demonstrating exercises and presentations seamlessly."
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
          PG & Research Department of Computer Science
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

export default MSCCS;
