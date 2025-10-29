import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

const BASE = "/mass_artsandscience";

const tabs = [
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "events", label: "Events", icon: CalendarDaysIcon },  
  { id: "facilities", label: "Facilities", icon: BuildingOfficeIcon },
];

const staffData = [
  { name: "Dr. G. Kumaraguru", position: "HOD of Defence & Strategic Studies", qualification: "M.A., Human Rights M.Phil, Ph.D., LLB" },
];

const Defence = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 text-justify font-medium">
              Department of Defence and Strategic studies was started in the year 2020-21 under MASS College of Arts and Science. It was established view to catieres to the executives in Tamil Nadu Government Administrative services and Union Public services and Defence services of youth in the above areas. The Defense semester papers are covered only competitive examination mode and civil service examination mo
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
                    <li>B.A., (Defence & Strategic Studies)</li>
                  </ul>
                </div>

              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.A. Defence and Strategic Studies</li>
                  <li>M.A. International Relations</li>
                  <li>M.A. Political Science</li>
                  <li>M.A. Public Administration</li>
                  <li>MBA in Defence Management or Public Services</li>
                  <li>M.Phil. / Ph.D. in Defence Studies or Strategic Affairs</li>
                  <li>PG Diploma in Security Studies / National Security</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Indian Armed Forces (Army, Navy, Air Force)</li>
                  <li>Paramilitary Forces (BSF, CRPF, CISF, etc.)</li>
                  <li>Defense Research Organizations (e.g., DRDO)</li>
                  <li>Public Services through UPSC (IAS, IPS, etc.)</li>
                  <li>Intelligence Agencies (RAW, IB, etc.)</li>
                  <li>Policy Think Tanks and Research Institutes</li>
                  <li>Teaching in Defence Studies and Military History</li>
                  <li>NGOs and International Peace Organizations</li>
                  <li>Disaster Management and Security Consultancy</li>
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
                <img src={`${BASE}/arts_images/events/police1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Building Prototype of the Police Station, Cholapuram</h3>
                  <p className="text-gray-600 text-sm mt-1">03 November 2023</p>
                  <p className="text-gray-700 mt-2">
                    Department of Defence and Strategic Studies Students designed a Building Prototype of the Police Station, Cholapuram.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/debate1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Debate about Ruling and Opposition Party</h3>
                  <p className="text-gray-600 text-sm mt-1">01 November 2023</p>
                  <p className="text-gray-700 mt-2">
                    Department of Defence and Strategic Studies organized a debate for the students of  BA Defence, I-BCA, III-BA ENGLISH on 01.11.2023. Students participated and acted as the ruling and opposition parties of the government and had debate.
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
              <p className="text-gray-700 text-justify font-medium">
                The department coming under the umbrella of MASS College of Arts and Science share the same vision Motivating students to acquire academic excellence and competitive examinations mods and create skills and personality development, physical development,mental ability with a seance of social responsibility development. So that they can face global level competition.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700 text-justify font-medium">
                To professionally train the students by molding their personality helping them to build managerial skills, leadership skills, Administrative skills physical and mental skills and facilitate them to acquire knowledge to transform them competent commanders.
              </p>
            </div>
          </>
        );

        case "facilities":
          return (
            <>
              {/* Facilities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-sky-700 mb-6 flex items-center gap-2">
                  <i className="fas fa-building text-sky-500"></i> Facilities
                </h3>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {[
                    "A comfortable and spacious seating arrangement provides a complete academic atmosphere.",
                    "Experienced & Dedicated Teaching Staff.",
                    "All departmental books are available in the Library for ready reference.",
                    "Seminars & Workshops Conducted regularly.",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl shadow hover:shadow-md transition-all"
                    >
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
                      <p className="text-gray-700 font-medium">{item}</p>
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
        <h1 className="text-white text-center text-3xl font-bold py-6 bg-fuchsia-900">
          Department of Defence & Strategic Studies
        </h1>

        <div className="flex flex-col md:flex-row">
          {/* Tabs */}
          <div className="flex flex-wrap md:flex-col bg-fuchsia-900 border-b md:border-b-0 md:border-r border-gray-200">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 text-sm sm:text-xl px-10 py-3 w-1/2 md:w-full justify-center md:justify-start border-b md:border-b-0 border-r md:border-r-0 border-gray-200 transition ${
                  activeTab === id
                    ? "bg-fuchsia-500 text-white"
                    : "text-white hover:bg-fuchsia-500"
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

export default Defence;
