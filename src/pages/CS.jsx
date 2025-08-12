import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

const BASE = "/mass_artsandscience2";

const tabs = [
  { id: "about", label: "About", icon: AcademicCapIcon },
  { id: "courses", label: "Courses", icon: BookOpenIcon },
  { id: "staff", label: "Staff", icon: UserGroupIcon },
  { id: "events", label: "Events", icon: CalendarDaysIcon },
  { id: "mission", label: "Mission", icon: LightBulbIcon },
];

const staffData = [
{ name: "Mrs. Revathi. R", position: "HOD Incharge / Computer Science", qualification: "MCA., M.Phil., M.E., NET" },
{ name: "Ms. Brathiusha K", position: "Asst. Prof & Computer Science", qualification: "B.E." },
{ name: "Mrs. Nandhini A", position: "Asst. Prof & Computer Science", qualification: "M.Sc (CS)" },
{ name: "Mrs. Surya G", position: "Asst. Prof & Computer Science", qualification: "MCA., M.Phil." },
{ name: "Mrs. Nisha Jerlin Robert", position: "Asst. Prof & Computer Science", qualification: "MCA" },
{ name: "Ms. Kaviya S", position: "Asst. Prof & Computer Science", qualification: "M.Sc., (CS)" },
{ name: "Mrs. Sowmiya B", position: "Asst. Prof & Computer Science", qualification: "M.Sc (SD)" },
{ name: "Mr. Rajasenan D", position: "Asst. Prof & Computer Science", qualification: "M.Sc (SD)" },
{ name: "Ms. Kaviya K", position: "Asst. Prof & Computer Science", qualification: "M.Sc (CS)" },
];

const CS = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium">
              The department, a unit of <strong>MASS College of Arts & Science</strong>, was established in 2005. Computer Science is a vast and dynamic field encompassing hardware and software design, development, and application. Career opportunities span across computer design, development, testing, transportation, communications, research, education, and management.
            </p>
            <p className="text-gray-700 mb-3 font-medium">
              A three-year Postgraduate program in M.C.A. was introduced in 2008. In 2014, the department earned recognition as a <strong>Research Centre by Bharathidasan University</strong> for Ph.D. programs in Computer Studies. The aim is to promote ethical and impactful research in the field.
            </p>
            <p className="text-gray-700 mb-3 font-medium">
              The department features state-of-the-art labs including Programming, Communication, and Research laboratories, a modern seminar hall with LCD projector, and a Wi-Fi-enabled campus to support digital learning.
            </p>

            <h3 className="text-2xl font-semibold mb-2 mt-6 text-sky-700">Infrastructure</h3>
            <p className="text-gray-700 mb-3 font-medium">
              The Department has spacious class rooms, well furnished Laboratories with good ventilation and lighting facilities.
            </p>
            <ul className="list-disc list-inside text-gray-700 mb-3 space-y-1 font-medium">
              <li>All Laboratories such as Programming, Communication, Research laboratories are equipped with vital equipments to congregate the requirements of the curriculum.</li>
              <li>It has computing lab with 100 workstations, 2 servers and 2 printers with all the required software and peripherals as per Bharathidasan University syllabus.</li>
              <li>The department offers free high-speed Internet facility through BSNL – 10Mbps RF connectivity.</li>
              <li>The labs also have a Portable Projector facility to demonstrate the lab exercises easily.</li>
            </ul>

            <h3 className="text-2xl font-semibold mb-2 mt-6 text-sky-700">Mandatory Disclosure</h3>
            <p className="text-gray-700 mb-4">
              <a
                href={`${BASE}/arts_images/pdf/mandatory-disclosure-cs.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                View Mandatory Disclosure (PDF)
              </a>
            </p>

            <h3 className="text-2xl font-semibold mb-2 text-sky-700">Board of Governors</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-300 rounded shadow">
                <thead>
                  <tr className="bg-sky-100 text-left">
                    <th className="px-4 py-2 border-b border-gray-300">S.No</th>
                    <th className="px-4 py-2 border-b border-gray-300">Name</th>
                    <th className="px-4 py-2 border-b border-gray-300">Designation</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr>
                    <td className="px-4 py-2 border-b">1</td>
                    <td className="px-4 py-2 border-b">S. Vijayakumar</td>
                    <td className="px-4 py-2 border-b">Chairman</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2 border-b">2</td>
                    <td className="px-4 py-2 border-b">V. Malini</td>
                    <td className="px-4 py-2 border-b">Secretary</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b">3</td>
                    <td className="px-4 py-2 border-b">V. Sridevi</td>
                    <td className="px-4 py-2 border-b">Trustee</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2 border-b">4</td>
                    <td className="px-4 py-2 border-b">M.A.S. Vignesh V Kumar</td>
                    <td className="px-4 py-2 border-b">Trustee</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border-b">5</td>
                    <td className="px-4 py-2 border-b">L. Ravi</td>
                    <td className="px-4 py-2 border-b">General Manager (Purchase Dept)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-2">6</td>
                    <td className="px-4 py-2">R.M. Veerapan</td>
                    <td className="px-4 py-2">Retired DGM (SIDCO)</td>
                  </tr>
                </tbody>
              </table>
            </div>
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
                    <li>BCA (Computer Application)</li>
                    <li>B.Sc (Computer Science)</li>
                    <li>B.Sc (Software Development)</li>
                    <li>B.Sc (Information Technology)</li>
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>MCA (Computer Application)</li>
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

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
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

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.E. / M.Tech in Computer Science / IT</li>
                  <li>MBA in Systems / Analytics</li>
                  <li>Ph.D in Advanced Computing</li>
                  <li>International Certifications (AWS, GCP, Azure, etc.)</li>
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
              <p className="text-gray-700 font-medium">
                To fabricate world-class professionals who have outstanding analytical skills, communication skills,
                team building spirit, and the talent to work in a cross-cultural environment. To turn out quality IT
                professionals who can autonomously design, develop, and realize computer applications.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700 font-medium">
                The Department of Computer Science hunts for functioning through compassion with competence and
                novelty to attain outstanding standards of quality education by keeping pace with rapidly changing
                technologies and build manpower of international standards with potential of accepting innovative
                challenges.
              </p>
            </div>

            {/* Objective */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Objectives</h3>
              <p className="text-gray-700 font-medium">
                The programs offered by the department disclose eminence education for the students especially the poor,
                rural, the needy, and the underprivileged by providing new career opportunities in IT sector,
                educational institutions, banking, and government services.
              </p>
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
          Department of Computer Science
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

export default CS;
