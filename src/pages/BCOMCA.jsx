import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  LightBulbIcon,
  BuildingOfficeIcon,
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
{ name: "Dr. Dhiviavalli B", position: "HOD OF Commerce CA", qualification: "M.Com., M.Phil., Ph.D" },
{ name: "Mrs. Nilavu R", position: "Asst. Prof. of Commerce CA", qualification: "M.Com., M.Phil" },
{ name: "Ms. Vijayakamashi V", position: "Asst. Prof. of Commerce CA", qualification: "M.Com., CMA Inter" },
];

const BCOMCA = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 text-justify font-medium">
              Sharp minds are at work at the School of Commerce, where students learn the latest trends in business, commerce and entrepreneurship. The faculty's enthusiasm to impart quality education is reflected in the student's inclination for perfection. The scholarly faculty team guides students at every step, motivating them to become worthy managers and administrators in the field. They engage in various forums to constantly upgrade their own skills and to ensure the students are well prepared to succeed.
            </p>
            <p className="text-gray-700 mb-3 text-justify font-medium">
              The three year UG degree program and the two year PG degree program lay stress on vital subjects like accounting, taxation, computer application, banking, managerial economics, business law, e - commerce, e - banking, statistics and tally. Aside from the general three year B.Com degree, the department also offers the degree in specialized areas such as Corporate Secretaryship, Bank Management, Marketing Management and Accounting and Finance.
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
                    <li>B.Com., (Computer Application)</li>
                  </ul>
                </div>

              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.Com</li>
                  <li>MBA</li>
                  <li>ICWA</li>
                  <li>CA</li>
                  <li>Associates of Company Secretary (ACS)</li>
                  <li>B.Ed</li>
                  <li>Charted Financial Analyst (CFA)</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Banks and Financial Institutions</li>
                  <li>Independent Practice</li>
                  <li>Accounts Officer</li>
                  <li>PRO</li>
                  <li>Bank Jobs</li>
                  <li>Marketing Fields</li>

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
                <img src={`${BASE}/arts_images/events/freshersday1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Fresher's Day</h3>
                  <p className="text-gray-600 text-sm mt-1"></p>
                  <p className="text-gray-700 mt-2">
                   
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/meet1.jpg`} alt="Event 2" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Management Meet</h3>
                  <p className="text-gray-600 text-sm mt-1"></p>
                  <p className="text-gray-700 mt-2">
                    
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
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>To develop the personality and communication skills of the students and to make them excel in corporate knowledge, fulfilling the expectations of the IT sector, Banking, and Insurance sectors.</li>
                  <li>To create young leaders with a global outlook in consonance with the liberalized economic scenario.</li>
                </ul>
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>To provide a platform for wider institution–industry interaction.</li>
                  <li>To explore and develop the entrepreneurial and leadership potential of the students.</li>
                  <li>To motivate and nurture co-operation, tolerance, and mutual respect in our nation of diversity.</li>
                </ul>
              </p>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Objectives</h3>
              <p className="text-gray-700">
                <ul className="list-decimal list-inside text-gray-700 space-y-1 font-medium">
                  <li>To provide basic understanding about Commerce and Computer Applications.</li>
                  <li>The specialization subjects are Accounting, Banking, Insurance, Computer Language, Software, and Software application in Commerce.</li>
                  <li>To provide a sound intellectual base from which an advanced career in Computer Applications can be developed.</li>
                  <li>To make the student familiar with the mechanism of conducting business dealings through electronic media.</li>
                </ul>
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
                    "Soft Skill Development Class.",
                    "Spoken English Class.",
                    "All departmental books are available in the Library for ready reference.",
                    "Seminars & Workshops Conducted regularly.",
                    "Online Scholarship Application Facility via Institution.",
                    "Natural Environment & Purified Drinking Water.",
                    "Canteen with hygienic food & snack items at nominal rates.",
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
                    title: "Computer Lab",
                    desc: "Our computer lab provides state-of-the-art systems with internet connectivity. It helps students learn programming, software tools, and research skills. The lab is spacious, fully air-conditioned, and designed for interactive learning."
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
                    <p className="text-gray-700 leading-relaxed font-medium text-justify">{infra.desc}</p>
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
          Department of Commerce Computer Application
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

export default BCOMCA;
