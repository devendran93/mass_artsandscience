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
{ name: "Dr. Suganthi K", position: "HOD of Commerce", qualification: "M.Com., M.Phil., Ph.D.," },
{ name: "Dr. Mathangi. V", position: "Asst. Prof. of Commerce", qualification: "M.Com., Ph.D., NET.," },
{ name: "Dr. Devi A", position: "Asst. Prof. of Commerce", qualification: "M.Com., M.Phil., Ph.D.," },
{ name: "Ms. Arockia Mary J", position: "Asst. Prof. of Commerce", qualification: "M.Com., M.Phil.," },
{ name: "Ms. Bharkavi M", position: "Asst. Prof. of Commerce", qualification: "M.Com.," },
{ name: "Mr. Abul Faish A", position: "Asst. Prof. of Commerce", qualification: "M.Com.," },
];

const Commerce = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 text-justify font-medium">
              The Department of Commerce is one of the renowned departments in the MASS College of Arts and Science which caters holistic commerce education to the students from all the strata of the society. The prime objectives of the Department are to train the students with knowledge and skills in the domain of commerce, instil values, find unique hidden talents and provide them an opportunity to realize their full potential. Keeping these lofty ideals in mind, the department grooms the students to meet the demands of ever-changing global employment market and entrepreneurial ventures. The motto is to achieve professional excellence while being socially responsible and proud citizens of India.           </p>
            <p className="text-gray-700 mb-3 text-justify font-medium">
              The department is academically well-qualified and experienced faculty members. The faculty members have been consistently involving themselves in publishing books, research papers in the reputed peer-reviewed journals and participating in various national and international seminars and conferences to keep them updated on current trends in commerce which ultimately benefits the students. To make our students versatile and employable, the department regularly conducts guest lectures, industrial visits, internship training,apprenticeship training andpersonality enhancement programmes.            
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
                    <li>B.Com.,</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Com.,</li>
                  </ul>
                </div>

              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.Com</li>
                  <li>MBA</li>
                  <li>ICWA</li>
                  <li>CA</li>
                  <li>Associates of Company Secretary (ACS)</li>
                  <li>Charted Financial Analyst (CFA)</li>
                </ul>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Job Opportunities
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
                <img src={`${BASE}/arts_images/events/vivekananda1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Vivekananda College for Women, Sirkali</h3>
                  <p className="text-gray-600 text-sm mt-1">26 February 2025</p>
                  <p className="text-gray-700 mt-2">
                    In Vivekananda College for Women Sirkali, Our Department PG students are participated and received certificate in international conference.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/senkamalathyar1.jpg`} alt="Event 2" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Senkamalathyar College</h3>
                  <p className="text-gray-600 text-sm mt-1">25 January 2025</p>
                  <p className="text-gray-700 mt-2">
                    In Senkamalathyar College Thanjavur, Our Department  Students are participated in Various Event.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/idhaya1.jpg`} alt="Event 3" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Idhaya College For women, Kumbakonam</h3>
                  <p className="text-gray-600 text-sm mt-1">09 October 2024</p>
                  <p className="text-gray-700 mt-2">
                    Our Department  Students are participated in Inter college competition and received medals and certificate for various event from  Idhaya college.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/mexplore1.jpg`} alt="Event 4" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">M-Explore 2025</h3>
                  <p className="text-gray-600 text-sm mt-1">04 March 2025</p>
                  <p className="text-gray-700 mt-2">
                    Our Department conduct International Management Meet. 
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
              <p className="text-gray-700 font-medium">
                To become a Centre of Excellence by imparting skill and value based education in Commerce and to make the students and the faculty into competent professional and responsible global citizens.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>To provide conducive environment for the students to cultivate self-learning attitude.</li>
                  <li>To adopt innovative and outcome-based teaching methods to hone the students’ learning and analytical skills.</li>
                  <li>To guide and help the students and the faculty to engage in research activities for the better progress of the nation.</li>
                  <li>To instill moral values and a sense of discipline in the students through co-curricular and extra-curricular activities.</li>
                  <li>To encourage experiential learning and entrepreneurial skills of the students to excel in global business environment.</li>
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
          PG Department of Commerce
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

export default Commerce;
