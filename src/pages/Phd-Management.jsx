import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  BuildingOffice2Icon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

const BASE = "/mass_artsandscience2";

const tabs = [
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "facilities", label: "Facilities", icon: BuildingOffice2Icon },
];

const staffData = [
{ name: "Dr. Manjula V", position: "Director of MBA", qualification: "M.B.A., M.Phil., PGDCA., Ph.D." },
{ name: "Dr. Ganesh Babu M", position: "Asst. Prof of MBA", qualification: "MBA., M.Phil., Ph.D.," },
{ name: "Dr. Vani G", position: "Asst. Prof of MBA", qualification: "MBA., M.Phil., Ph.D.," },
{ name: "Mr. Vimalanathan K", position: "Asst. Prof of MBA", qualification: "MBA., M.Phil." },
{ name: "Mrs. Kamala R", position: "Asst. Prof of MBA", qualification: "M.Com., M.Phil., B.Ed." },
];

const PhdManagement = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              Providing a thorough grounding in all the essential elements of business and management based on world-leading research, our Ph.D. in Management is your graduate conversion course, key to your future career. You will develop essential skills ranging from the mathematical to the interpersonal and you will be challenged to excel across a wide range of theoretical and practical disciplines.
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

                {/* Research */}
                <div className="bg-white border-l-4 border-violet-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-violet-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> Research
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>Ph.D., (Management)</li>
                  </ul>
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Post Doctoral Fellowship</li>
                  <li>DBA (Executive Doctorate Business Administration)</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Operations and Project Management</li>
                  <li>Management Roles</li>
                  <li>Post-Doctoral Research Fellow</li>
                  <li>Assistant Professor/Lecturer</li>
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


      case "mission":
        return (
          <>
            {/* Vision */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Vision</h3>
              <p className="text-gray-700 font-medium text-justify">
                Students are expected to conduct original research and write a dissertation on a specific topic within management.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700 font-medium text-justify">
                To provide a high quality, values - based management education and research training to mature business leaders and scholars. To foster a spirit of inquiring , enabling original research that addresses Complex management issues and contribute new knowledge. To cultivate individuals with Global perspective and  specialised knowledge in their chosen  area of Management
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
          Research Department of Management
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

export default PhdManagement;
