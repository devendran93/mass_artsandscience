import React, { useState } from "react";
import { Link } from "react-router-dom"
import DepartmentEventPage from './DepartmentEventPage'
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

 

const tabs = [
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "mission", label: "Vision & Mission", icon: LightBulbIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "events", label: "Events", icon: CalendarDaysIcon },
  { id: "facilities", label: "Facilities", icon: BuildingOfficeIcon },
];

const staffData = [
{ name: "Dr. Mathialagan. R", position: "HOD of Life Science", qualification: "M.Sc., B.Ed., M.Phil., Ph.D." },
{ name: "Dr. Deepa. B", position: "Asst. Prof. of Life Science", qualification: "M.Sc., M.Phil., Ph.D.," },
{ name: "Dr. Indra. R", position: "Asst. Prof. of Life Science", qualification: "M.Sc., PGDCA., M.Phil., B.Ed., Ph.D.," },
{ name: "Mrs. Keerthiga R", position: "Asst. Prof. of Life Science", qualification: "M.Sc., NET(ICAR)" },
{ name: "Mrs. Geetha S", position: "Asst. Prof. of Life Science", qualification: "M.Sc., M.Phil.," },
{ name: "Mrs. Vinithra. G", position: "Asst. Prof. of Life Science", qualification: "M.Sc., B.Ed., PGDCA" },
];


const LifeSciences = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The Department of Life Sciences is dedicated to excellence in teaching and research across diverse fields of biological sciences. The department provides a strong foundation in the fundamentals of life processes, while also focusing on modern developments in biotechnology, microbiology, and biochemistry. With well-equipped laboratories, experienced faculty members, and active research programs, the department nurtures students to become skilled professionals, researchers, and innovators.
           </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The department regularly organizes seminars, workshops, and training programs to bridge the gap between academic knowledge and industry needs. Students are also encouraged to participate in research projects, publications, and higher studies.           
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
                    <li>B.Sc., (Bio-Technology)</li>
                    <li>B.Sc., (Microbiology)</li>
                    <li>B.Sc., (Bio-Chemistry)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Sc., (Bio-Technology)</li>
                    <li>M.Sc., (Microbiology)</li>
                  </ul>
                </div>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.Sc. in Biochemistry, Biotechnology, Microbiology, Environmental Science, Molecular Biology, Genetics, Food Science, Bioinformatics, etc.</li>
                  <li>Specialized research in areas like Cancer Biology, Immunology, Plant Biotechnology, Genetic Engineering, Industrial Microbiology, and Environmental Biotechnology.</li>
                  <li>M.Tech. in Biotechnology, M.Pharm., MBA in Healthcare/Pharma Management, Clinical Research, Forensic Science, etc.</li>
                </ul>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Genetic Engineer</li>
                  <li>Medical Coding Specialist</li>
                  <li>Pharma Quality Analyst</li>
                  <li>Lab Technician in Hospitals or Diagnostic Labs</li>
                  <li>Research Associate / Scientist in R&D Labs</li>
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
           <DepartmentEventPage departmentName="Life Science" /> 
        );
 
      case "mission":
        return (
          <>
            {/* Vision */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Vision</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium text-justify">
                  <li>To emerge as a premier hub of excellence in life sciences, inspiring innovation, discovery, and sustainable solutions for the benefit of humanity.</li>
                  <li>To cultivate globally competent graduates and researchers who contribute to advancements in health, agriculture, industry, and environmental conservation.</li>
                  <li>To foster interdisciplinary learning and research that bridges traditional biological sciences with cutting-edge technologies.</li>
                  <li>To be recognized as a leader in life sciences education and research, driving societal progress through knowledge, innovation, and collaboration.</li>
                </ul>
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium text-justify">
                  <li>To provide quality education in biochemistry, biotechnology, microbiology and allied fields of life sciences.</li>
                  <li>To develop skilled graduates and postgraduates with strong research aptitude and ethical values.</li>
                  <li>To promote innovative research addressing health, agriculture, industry, and environmental challenges.</li>
                  <li>To collaborate with industries, research institutions, and communities for knowledge sharing and application.</li>
                  <li>To nurture curiosity, critical thinking, and lifelong learning among students.</li>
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
                    "All departmental books are available in the Library for ready reference.",
                    "Seminars & Workshops Conducted regularly.",
                    "The college maintains well-equipped and modern laboratories to support the academic and research activities for the department."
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
          PG Department of Life Science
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

export default LifeSciences;
