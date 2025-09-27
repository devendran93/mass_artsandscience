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
  {name: "Mr. K. Ayyappan", position: "HOD of English", qualification: "M.A., B.Ed., M.Phil."},
  {name: "Mr. S. Santhoshkumar", position: "Asst. Prof. of English", qualification: "M.A., M.Phil., M.Ed.,"},
  {name: "Mrs. M. Kalaivani", position: "Asst. Prof. of English", qualification: "M.A., B.Ed., D.Ted.,"},
  {name: "Mrs. M. Keerthana", position: "Asst. Prof. of English", qualification: "M.A., B.Ed."},
  {name: "Mrs. A. Pavithra", position: "Asst. Prof. of English", qualification: "M.A., M.Ed."},
  { name: "Mr. D. Sivanandam", position: "Asst. Prof. of English", qualification: "M.A., M.Phil., B.Ed."},
];

const English = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              To facilitate students enrich their communication skills in the English language and inculcate in them a love for reading and interpreting literature.The teaching methodology followed in the Department focuses on the following aspects of teaching and learning. 
              The pedagogical theory for the student-centred curriculum is based on Lev Vygotsky’s seminal principle that “meaning should constitute the central aspect of any unit of study.” Hence there will be a strong emphasis throughout the entire course to teach English as a means of communication rather than as an end in itself. 
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              However, attention will be given to language development, grammar and vocabulary and pronunciation by leveraging Task Based Learning to mesh classroom language learning with language use in real life situations outside the classroom. Classroom lectures, seminars, pair and group work based not only on the prescribed texts but, from time to time, also on supplementary authentic materials like advertisements, newspaper and magazine articles, audio and video files, movie clips. However, our general English courses and our many writing courses address more directly these core skills.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The department believes students should understand the "meaning" of literature in terms of social, cultural, aesthetic, and intellectual movements that are also the provinces of the social sciences. In addition, we have several courses devoted to studying theories of literature. Several others discuss literature as a realm of experience that reflects aspects of the social and cultural contexts in which it is embedded.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              Student-centred formative assessment which assesses linguistic and communicative competencies is integrated into the curriculum in the form of Continuous Assessment tests, seminars and short paper presentations, in order to promote commitment to the learning objectives and thus enhance learner motivation.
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
                    <li>B.A., (English Literature)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.A., (English Literature)</li>
                  </ul>
                </div>

                {/* Research */}
                <div className="bg-white border-l-4 border-violet-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-violet-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> Research
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>Ph.D., (English)</li>
                  </ul>
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.A. English Literature</li>
                  <li>M.A. Human Resource Management</li>
                  <li>Master of Social Work (M.S.W)</li>
                  <li>M.A. Mass Communication</li>
                  <li>B.Ed.</li>
                  <li>M.Sc. Psychology</li>
                  <li>M.S. Education Management</li>
                  <li>P.G. Diploma in Journalism</li>
                  <li>M.A. Personnel Management</li>
                  <li>Master of Women’s Studies</li>
                  <li>M.A. Travel and Tourism Management</li>
                  <li>M.A. Public Administration</li>
                  <li>M.A. Sociology</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Business Process Outsourcing (BPO) units</li>
                  <li>Local and International Call Centers</li>
                  <li>Journalism</li>
                  <li>School Teachers</li>
                  <li>All front office jobs demanding good communication skills</li>
                  <li>Publishing industry – Editing and Proofreading</li>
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
                  <img src={`${BASE}/arts_images/events/litwit1.jpg`} alt="International Conference – Idhaya College for Women" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">LIT-WIT 2020 Day-1</h3>
                    <p className="text-gray-600 text-sm mt-1">08 June 2020</p>
                    <p className="text-gray-700 mt-2">It is an interactive competition designed to celebrate creativity, communication, and critical thinking. This unique platform brings together young minds to showcase their literary brilliance, wit, and presentation skills in a vibrant online setting.</p>
                  </div>
                </div>
              </Link>

              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/litwit2.jpg`} alt="International Conference – Idhaya College for Women" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">LIT-WIT 2020 Day-2</h3>
                    <p className="text-gray-600 text-sm mt-1">09 June 2020</p>
                    <p className="text-gray-700 mt-2">It is an interactive competition designed to celebrate creativity, communication, and critical thinking. This unique platform brings together young minds to showcase their literary brilliance, wit, and presentation skills in a vibrant online setting.</p>
                   </div>
                </div>
              </Link>

              <Link to="/events">
                <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                  <img src={`${BASE}/arts_images/events/litwit3.jpg`} alt="International Conference – Idhaya College for Women" className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">LIT-WIT 2020 Day-3</h3>
                    <p className="text-gray-600 text-sm mt-1">10 June 2020</p>
                    <p className="text-gray-700 mt-2">It is an interactive competition designed to celebrate creativity, communication, and critical thinking. This unique platform brings together young minds to showcase their literary brilliance, wit, and presentation skills in a vibrant online setting.</p>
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
              <p className="text-gray-700 font-medium">
                To foster knowledge, social responsibility and a love of Language and Literature for the students to have intellectual courage and be Successful in their life.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                    <li>To encourage and enhance continual learning of the students.</li>
                    <li>To stimulate the students’ mind to solve social, cultural, economic, and educational issues of the country.</li>
                    <li>To felicitate the students’ interest towards learning and mastering the English language.</li>
                    <li>To motivate the learners to study literary works that expose them to new ideas and experiences.</li>
                    <li>To emphasize and guide the students to have academic and professional competence to achieve what they aspire.</li>
                    <li>To give the students creative freedom to expose their talents in writing.</li>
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
          PG and Research Department of English 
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

export default English;
