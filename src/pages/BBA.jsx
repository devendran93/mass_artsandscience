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

const BASE = "/mass_artsandscience2";

const tabs = [
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "events", label: "Events", icon: CalendarDaysIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "facilities", label: "Facilities", icon: BuildingOfficeIcon },
];

const staffData = [
{ name: "Ms. Anitha. M", position: "Asst. Prof. of BBA", qualification: "M.Com., M.Phil" },
{ name: "Mrs. Vijayalakshmi R", position: "Asst. Prof. of BBA", qualification: "M.B.A., M.Com." },
{ name: "Ms. Ishwarya N", position: "Asst. Prof. of BBA", qualification: "B.A (English)., MBA.," },
];

const BBA = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700">About the Departments</h2>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              Sharp minds are at work at the Business Administration, where students learn the latest trends in business, commerce and entrepreneurship. The faculty's enthusiasm to impart quality education is reflected in the student's inclination for perfection.
              The scholarly faculty team guides students at every step, motivating them to become worthy managers and administrators in the field. They engage in various forums to constantly upgrade their own skills and to ensure the students are well prepared to succeed.
            </p>
            <p className="font-medium text-gray-700 text-justify">
              The three year UG degree program and the two year PG degree program lay stress on vital subjects like accounting, taxation, computer application, banking, managerial economics, business law, e-commerce, e-banking, and statistics.
            </p>
          </>
        );

        case "courses":
          return (
            <>
              <h2 className="text-3xl font-bold text-sky-700 mb-6 flex items-center gap-2">
                <i className="fas fa-book text-sky-500"></i> Our Courses
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* UG Course */}
                <div className="bg-white border-l-4 border-sky-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-sky-700 flex items-center gap-2">
                    <i className="fas fa-user-graduate"></i> UG
                  </h3>
                  <ul className="list-disc list-inside ml-5 mt-2 text-gray-700 space-y-1 font-medium">
                    <li>BBA</li>
                </ul>
                </div>

                {/* PG Course */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2">
                    <i className=" fas fa-user-tie"></i> PG
                  </h3>
                  <ul className="list-disc list-inside ml-5 mt-2 text-gray-700 space-y-1 font-medium">
                    <li>MBA</li>
                </ul>
                </div>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2 ">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>MBA in Finance / HR / Marketing</li>
                  <li>M.Com / MIB / MHRM</li>
                  <li>PG Diploma in Business Analytics / Digital Marketing</li>
                  <li>International Certifications (CFA, CPA, etc.)</li>
                </ul>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Business Analyst</li>
                  <li>HR Executive</li>
                  <li>Marketing Manager</li>
                  <li>Banking & Finance Officer</li>
                  <li>Entrepreneur</li>
                </ul>
              </div>
            </>
          );

      case "staff":
        return (
          <>
            <h2 className="text-2xl font-semibold text-center mb-4 text-sky-700">Faculty</h2>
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
                <img src={`${BASE}/arts_images/events/management1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Cultural Meet</h3>
                  <p className="text-gray-600 text-sm mt-1">04 March 2025</p>
                  <p className="text-gray-700 mt-2">
                    A One Day International Level Management Cultural Meet.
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
          
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Vision</h3>
              <p className="text-gray-700 font-medium">
                To develop dynamic business leaders equipped with managerial excellence, entrepreneurial mindset, and a commitment to ethical and sustainable practices in the global business environment.
              </p>  
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>To provide comprehensive knowledge of business administration, management, and organizational practices.</li>
                  <li>To cultivate leadership, teamwork, and problem-solving skills.</li>
                  <li>To encourage innovation, creativity, and entrepreneurship.</li>
                  <li>To integrate technology, analytics, and modern business tools into learning.</li>
                </ul>
              </p>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Objectives</h3>
              <p className="text-gray-700">
                <ul className="list-decimal list-inside text-gray-700 space-y-1 font-medium">
                  <li>Build a strong foundation in management, finance, marketing, human resources, and operations.</li>
                  <li>Equip students with skills for corporate, entrepreneurial, and leadership roles.</li>
                  <li>Foster analytical and decision-making abilities through case studies and projects.</li>
                  <li>Promote industry exposure through internships, workshops, and seminars.</li>
                  <li>Prepare graduates for higher studies, competitive exams, and global career opportunities.</li>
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
          Department of Business Administration
        </h1>

        <div className="flex flex-col md:flex-row">
          {/* Tabs */}
          <div className="flex flex-wrap md:flex-col bg-teal-900 border-b md:border-b-0 md:border-r border-gray-200">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 text-md sm:text-xl px-10 py-3 w-1/2 md:w-full justify-center md:justify-start border-b md:border-b-0 border-r md:border-r-0 border-gray-200 transition ${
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

export default BBA;
