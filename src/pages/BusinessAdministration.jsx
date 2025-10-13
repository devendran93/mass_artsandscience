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
{ name: "Dr. Manjula V", position: "Director of MBA", qualification: "M.B.A., M.Phil., PGDCA., Ph.D.," },
{ name: "Mr. Vimalanathan K", position: "Asst. Prof of MBA", qualification: "MBA., M.Phil.," },
{ name: "Mrs. Kamala R", position: "Asst. Prof of MBA", qualification: "M.Com., M.Phil., B.Ed.," },
{ name: "Ms. M. Anitha", position: "Asst. Prof of BBA", qualification: "M.Com., M.Phil.," },
{ name: "Mrs. R. Vijayalakshmi", position: "Asst. Prof of BBA", qualification: "M.B.A., M.Com.," },
{ name: "Ms. K. Manimekalai", position: "Asst. Prof of BBA", qualification: "M.Com.," },
];

const BusinessAdministration = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700">About the Department</h2>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              The Department of Management Studies is a hub of excellence, fostering intellectual growth and professional development. It emphasizes holistic education by integrating core management principles with emerging trends in business and technology. The department aims to create leaders who are not only skilled managers but also socially responsible and ethically driven individuals.
            </p>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              This course was approved by AICTE and TANCET Exam Code - 467.
            </p>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              Our curriculum is carefully designed to meet the demands of the ever-evolving corporate world. It blends classroom learning with experiential exposure through seminars, workshops, case discussions, and internships. Students gain insights into areas such as marketing, finance, human resource management, operations, entrepreneurship, and business analytics, equipping them to handle complex business challenges with confidence.
            </p>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              The department actively collaborates with reputed industries, corporate leaders, and academic institutions to ensure that students are industry-ready. Guest lectures by eminent professionals, industry visits, and internship opportunities form an integral part of the learning process, bridging the gap between theory and practice.
            </p>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              In addition to academics, the Department nurtures entrepreneurial skills and innovative thinking. With initiatives such as entrepreneurship cells, business clubs, and research forums, students are encouraged to ideate, innovate, and implement business solutions for real-world problems.
            </p>
            <p className="font-medium text-gray-700 mb-3 text-justify">
              The Department also emphasizes personality development, communication skills, leadership qualities, and ethical decision-making. Training in soft skills, aptitude, and corporate etiquette ensures that graduates are well-prepared for placements in leading organizations worldwide.
            </p>
            <p className="font-medium text-gray-700 text-justify">
              Career Opportunities: Graduates can pursue careers in consulting, banking and finance, corporate management, human resources, marketing, international business, or embark on entrepreneurial ventures. Many also choose to continue their studies through MBA and doctoral programs at reputed institutions in India and abroad.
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
                    <p className="text-red-500 mt-4">Electives</p>
                    <ul className="list-disc list-inside ml-5 mt-2 text-gray-700 space-y-1 font-medium">
                    <li>HR</li>
                    <li>Finance</li>
                    <li>Marketing</li>
                    <li>Systems</li>
                    </ul>
                </ul>
                </div>

                {/* Research Courses */}
                <div className="bg-white border-l-4 border-purple-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-purple-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-microscope"></i> Research
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>Ph.D., (Management)</li>
                  </ul>
                </div>
              </div>
              
              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2 ">
                  <i className="fas fa-graduation-cap"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Ph.D.,</li>
                  <li>MHRM</li>
                  <li>PG Diploma in Business Analytics</li>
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
                <img src={`${BASE}/arts_images/events/idhayainternational1.jpg`} alt="International Conference – Idhaya College for Women" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">International Conference – Idhaya College for Women</h3>
                  <p className="text-gray-600 text-sm mt-1">08 August 2025</p>
                  <p className="text-gray-700 mt-2">On August 8, 2025, thirty-one of our students actively participated in the International Conference organized by Idhaya College for Women. The event provided them with an opportunity to present their ideas, engage with experts, and gain valuable exposure to global academic and research perspectives.</p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/farewellmba1.jpg`} alt="Farewell Function" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Farewell Function</h3>
                  <p className="text-gray-600 text-sm mt-1">08 April 2025</p>
                  <p className="text-gray-700 mt-2">The Marketing Club is hosting a heartfelt Farewell Function to bid adieu to our graduating batch. Join us as we celebrate their journey, cherish the memories, and send them off with best wishes for the exciting path ahead.</p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/quiz1.jpg`} alt="Quiz Competition – Organized by the Marketing Club" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Quiz Competition – Organized by the Marketing Club</h3>
                  <p className="text-gray-600 text-sm mt-1">02 August 2024</p>
                  <p className="text-gray-700 mt-2">The Marketing Club is hosting an exciting Quiz Competition designed to test your knowledge, quick thinking, and marketing savvy. Compete in teams or individually, tackle challenging questions, and stand a chance to win attractive prizes.</p>
                </div>
              </div>
            </Link>
            
            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/gd1.jpg`} alt="Group Discussion" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Group Discussion</h3>
                  <p className="text-gray-600 text-sm mt-1">05 July 2024</p>
                  <p className="text-gray-700 mt-2">The Marketing Club invites you to take part in an interactive Group Discussion where ideas meet perspectives. This session will help you sharpen your communication, critical thinking, and teamwork skills while discussing trending topics and real-world issues.</p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/motivation1.jpg`} alt="Motivational Speech by Ms. Ramaya Ragavan" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Motivational Speech by Ms. Ramya Ragavan</h3>
                  <p className="text-gray-600 text-sm mt-1">20 July 2024</p>
                  <p className="text-gray-700 mt-2">The Marketing Club proudly presents an inspiring session with Ms. Ramya Ragavan, renowned for her impactful talks on personal growth, leadership, and success mindset.</p>
                </div>
              </div>
            </Link>
            
            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/productlaunch1.jpg`} alt="Product Launch" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Product Launch</h3>
                  <p className="text-gray-600 text-sm mt-1">09 August 2024</p>
                  <p className="text-gray-700 mt-2">Latest innovation in an exclusive Product Launch Event. Be among the first to witness the reveal, explore the features, and experience the vision behind our new creation.</p>
                </div>
              </div>
            </Link>
          </div>
          </>
        );

      case "mission":
        return (
          <>
            <h2 className="text-2xl font-semibold mb-4 text-black">Vision</h2>
            <p className="text-gray-700 font-semibold text-justify">
              To be a leading institution in producing highly skilled and dynamic business professionals who are recognized for their ethical values, critical thinking, and innovative mindset; making a significant impact on the global business landscape. To develop the human potential to achieve different opportunities in the future, the department persistently strives to grow into a distinguishable position in Management studies to create the best business graduates and socially responsible professionals. </p>
            <h2 className="text-2xl font-semibold mb-4 mt-4 text-black">Mission</h2>
            <p className="text-gray-700 font-semibold text-justify">
              To develop individuals having an entrepreneurial and innovative mindset with problem-solving capabilities.
              To provide a comprehensive and rigorous education that equips students with a strong foundation in business knowledge, analytical thinking, and problem-solving skills.
              To foster a culture of integrity, responsible decision-making, and ethical leadership; preparing students to navigate complex business challenges with integrity and social responsibility.
              To encourage an entrepreneurial mindset and cultivate a passion for innovation, empowering students to think creatively, embrace change, and identify opportunities for growth and value creation.             
            </p> 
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
          PG & Research Department of Management studies
        </h1>

        <div className="flex flex-col md:flex-row">
          {/* Tabs */}
          <div className="flex flex-wrap md:flex-col bg-fuchsia-900 border-b md:border-b-0 md:border-r border-gray-200">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 text-md sm:text-xl px-10 py-3 w-1/2 md:w-full justify-center md:justify-start border-b md:border-b-0 border-r md:border-r-0 border-gray-200 transition ${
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

export default BusinessAdministration;
