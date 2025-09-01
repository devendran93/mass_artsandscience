import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

const BASE = "/mass_artsandscience2";

const tabs = [
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "facilities", label: "Facilities", icon: BuildingOfficeIcon },
];

const staffData = [
{ name: "Mr. Sanjai Gandhi. K", position: "HOD Incharge / Mathematics", qualification: "M.Sc., M.Phil., B.Ed." },
{ name: "Ms. Renuka. V", position: "Asst. Prof. of Mathematics", qualification: "M.Sc., M.Phil." },
];

const MscMaths = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The department strives to create an atmosphere of learning to enable the students to develop sound cognitive and problem solving skills. The goal is to promote perseverance to achieve strong numerical maturity geared to meet the career prospects available due to ICT revolution. To sensitise the students to discharge the duties in real life with honesty and social integrity.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              To inculcate quantitative and analytical skills so as to develop strong logical reasoning by stimulating human curiosity and to empower rural women with sound analytical and reasoning to face head on the highly competitive world. the department organizes workshops, State / National / International Conferences as well as a Scholar in Residence Programme to update and share knowledge on recent advances in Mathematics.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The Department also has a varied collection of Text books and Reference books which are lent to the students for their reference. The Department has a LCD projector which is used for class room teaching and Mathematics Association activities.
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
                    <li>B.Sc., (Mathematics)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Sc (Mathematics)</li>
                  </ul>
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.Sc. Mathematics / M.Sc. Applied Mathematics</li>
                  <li>M.B.A. / M.Sc. Information Technology / M.C.A. / PGDCA</li>
                  <li>M.A. Econometrics</li>
                  <li>B.Ed</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                    <li>Business Process Outsourcing (BPO) units</li>
                    <li>High demand for Mathematics Teachers in U.K. and U.S.A.</li>
                    <li>Statistician and Numerical Analyst roles in IT companies</li>
                    <li>Self-employment through tutorial and coaching centers</li>
                    <li>Actuarial Assistant in banks and financial institutions</li>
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
                The department strives to create its reputation by offering the students quality education, empowering them with bright knowledge in mathematics, encouraging them to pursue higher education and involve in research activities.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-800 space-y-1 font-medium text-justify">
                  <li>To enhance the quality of mathematical, analytical, and creative skills of the students.</li>
                  <li>To provide a strong foundation to join higher studies and to serve in leading industries.</li>
                  <li>To apply mathematical and computational skills in real life.</li>
                  <li>To enable the students and the faculty to become lifelong learners and practitioners of mathematics.</li>
                </ul>
              </p>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Objectives</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-800 space-y-1 font-medium text-justify">
                  <li>To develop logical thinking, analytical reasoning and problem-solving skills in students</li>
                  <li>To meet the growing demand in the Industrial, Marketing, Communication Sectors, etc</li>
                  <li>To widen their knowledge horizons through research</li>
                  <li>To prepare students to have a sound foundation in Mathematics</li>
                  <li>To enable the students to appreciate the intrinsic aspects of Mathematics</li>
                  <li>To introduce realistic applications of Mathematics in related Sciences</li>
                  <li>To cultivate the skills which will enable the students to continue in self-education</li>
                  <li>To pass on the passion for Mathematics to the younger generation</li>
                  <li>To familiarize students with the universal language of Mathematics precise in symbolic vocabulary, abstractions, generalizations and conventions</li>
                  <li>To enhance the Mathematical maturity in them with in-depth knowledge in pure and applied branches of Mathematics</li>
                  <li>To make them competent, resourceful, employable and empowered to adapt to changes</li>
                  <li>To keep students abreast of the current and conversant in the recent development in the field</li>
                  <li>To encourage students to become techno savvy with a perception widened by Mathematics</li>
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

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-white py-10 px-4">
      <div className="max-w-8xl mx-auto bg-white">
        <h1 className="text-white text-center text-3xl font-bold py-6 bg-teal-900">
          PG Department of Mathematics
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

export default MscMaths;
