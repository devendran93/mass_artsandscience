import React, { useState } from "react";
import { Link } from "react-router-dom"
import {
  UserGroupIcon,
  BookOpenIcon,
  AcademicCapIcon,
  CalendarDaysIcon,
  BuildingOfficeIcon,
  LightBulbIcon,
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
{ name: "Dr. Mathialagan. R", position: "Asst. Prof. & HOD-i/c", qualification: "B.Ed., M.Sc., M.Phil., Ph.D." },
{ name: "Dr. Deepa. B", position: "Asst. Prof. of Life Science", qualification: "M.Sc., M.Phil., Ph.D.," },
{ name: "Dr. Indra. R", position: "Asst. Prof. of Life Science", qualification: "M.Sc., M.Phil., Ph.D." },
{ name: "Mrs. Keerthiga R", position: "Asst. Prof. of Life Science", qualification: "M.Sc., SET" },
{ name: "Mrs. Geetha S", position: "Asst. Prof. of Life Science", qualification: "M.Sc., M.Phil." },
{ name: "Mrs. Vinithra. G", position: "Asst. Prof. of Life Science", qualification: "M.Sc." },
{ name: "Dr. Bathmapriya. L", position: "DMLT", qualification: "M.Sc., M.Phil., Ph.D.," },
];

const BioTechnology = () => {
  const [activeTab, setActiveTab] = useState("about");

  const getContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <h2 className="text-3xl font-semibold mb-4 text-sky-700 ">About the Department</h2>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The aim of the Department of Life Science is to impart quality education to students, prepare them for new research challenges and to encourage the kind of technology which works towards the betterment of society.
              The department ensures that students who have completed the course have the necessary skills to enter the Biotechnology job sector. The courses offered include Molecular Biology, Industrial Microbiology and Plant Biotechnology - all of which can be applied to the fields of agriculture and animal / marine technology - as well as Medical Biotechnology, which has tremendous potential for drug development.
            </p>
            <p className="text-gray-700 mb-3 font-medium text-justify">
              The department has a well-equipped laboratory with modern equipment. which enables the students to carry out basic research activities under the guidance of the faculty The lab provides the students with an ideal platform for inter-disciplinary research and facilitates interaction between faculty and students.
              The three-month Research Project, taken up in the final semester under the guidance of the faculty, enables the students to put their knowledge to use and to hone their analytical and reasoning skills.
              The Dissertation and viva voce pave the way for future doctoral research. The department regularly organizes guest lectures by eminent scientists from Research Institutes to provide exposure in research areas. Field visits to Industrial and Research Institutes are regularly arranged.
              Students present papers to their fellow students as part of the activities of the departmental Journal Club. Students also attend intercollegiate seminars where they present papers and posters.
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
                  </ul>
                </div>

                {/* PG Courses */}
                <div className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-md p-5 hover:shadow-lg transition-all">
                  <h3 className="text-xl font-semibold text-emerald-700 flex items-center gap-2 mb-2">
                    <i className="fas fa-user-tie"></i> PG Courses
                  </h3>
                  <ul className="list-disc list-inside ml-5 text-gray-700 space-y-1 font-medium">
                    <li>M.Sc., (Bio-Technology)</li>
                  </ul>
                </div>
              </div>

              {/* Job Opportunities */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-amber-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-briefcase"></i> Higher Studies
                </h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>M.Tech in Biotechnology</li>
                  <li>PG Diploma in Clinical Research / Bioinformatics / Lab Technology</li>
                  <li>Ph.D. in Biotechnology / Life Sciences</li>
                  <li>MBA in Biotechnology / Healthcare Management / Pharma Management</li>
                </ul>
              </div>

              {/* Higher Studies */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-rose-600 mb-4 flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i> Job Opportunities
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
          <>
            <h2 className="text-3xl text-center font-bold text-sky-700 mb-4">Our Events</h2>
            <div className="grid md:grid-cols-2 gap-6">
            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/antiragging1.jpg`} alt="Event 1" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Anti-ragging Awareness Programme</h3>
                  <p className="text-gray-600 text-sm mt-1">08 April 2024</p>
                  <p className="text-gray-700 mt-2">
                    Our institution regularly conducts Anti-Ragging Awareness Programmes to sensitize students—especially freshers and seniors—about the ill effects of ragging. These sessions are aimed at fostering a sense of mutual respect, discipline, and empathy.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/entrepreneurship1.jpg`} alt="Event 2" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">State Level Seminar on Entrepreneurship Programme in Life Sciences</h3>
                  <p className="text-gray-600 text-sm mt-1">6 October 2023</p>
                  <p className="text-gray-700 mt-2">
                    To encourage students and young researchers in Life Sciences to explore entrepreneurial opportunities and innovations that contribute to health, agriculture, biotechnology, and sustainable development.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/workshop1.jpg`} alt="Event 3" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Workshop on Laboratory Experiments</h3>
                  <p className="text-gray-600 text-sm mt-1">5 April 2024</p>
                  <p className="text-gray-700 mt-2">
                    To enhance practical knowledge and laboratory skills among students by providing hands-on experience with advanced diagnostic techniques and lab procedures commonly used in clinical settings.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/intercollege1.jpg`} alt="Event 4" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Industrial Visit</h3>
                  <p className="text-gray-600 text-sm mt-1">26 April 2025</p>
                  <p className="text-gray-700 mt-2">
                    To expose postgraduate students to real-world industrial applications in the field of food science and biotechnology, bridging academic knowledge with practical insight in Indian Institute of Food Science & Technology
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/rajiv1.jpg`} alt="Event 5" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Rajiv Gandhi Centre for Aquaculture</h3>
                  <p className="text-gray-600 text-sm mt-1">27 March 2025</p>
                  <p className="text-gray-700 mt-2">
                    To provide postgraduate students with field-level exposure and experiential learning in practices, focusing on sustainable technologies and real-time techniques.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/currenttreends.jpg`} alt="Event 6" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Current Trends in Research and Entrepreneurship</h3>
                  <p className="text-gray-600 text-sm mt-1">18 July 2024</p>
                  <p className="text-gray-700 mt-2">
                    To enlighten students and young researchers on emerging trends in scientific research and entrepreneurial ventures, and to bridge the gap between academia and industry innovation.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/tastyterrace1.jpg`} alt="Event 7" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Tasty Terrace 2022</h3>
                  <p className="text-gray-600 text-sm mt-1">25 March 2022</p>
                  <p className="text-gray-700 mt-2">
                    The “Tasty Terrace 2022” was a fun-filled food fest organized by students under the guidance of the Department of Life Science. The terrace was transformed into a vibrant food court featuring a variety of stalls offering traditional and innovative dishes.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/oneday1.jpg`} alt="Event 8" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">One-Day Hands-On Training Workshop</h3>
                  <p className="text-gray-600 text-sm mt-1">16 July 2023</p>
                  <p className="text-gray-700 mt-2">
                    To provide experiential learning opportunities and skill enhancement in core life science techniques, enabling students to bridge the gap between theoretical knowledge and laboratory application.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/farewelllifescience1.jpg`} alt="Event 9" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Farewell Party Celebration</h3>
                  <p className="text-gray-600 text-sm mt-1">20 March 2024</p>
                  <p className="text-gray-700 mt-2">
                    The P.G. Department of Life Science hosted a heartfelt farewell party on 20th March 2024 to bid adieu to the outgoing batch of postgraduate students. The event was filled with emotion, laughter, and memories, as students and faculty came together to celebrate the journey and achievements of the graduating class.
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/events">
              <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                <img src={`${BASE}/arts_images/events/bioolympiad1.jpg`} alt="Event 10" className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800">Bioolympiad 2022</h3>
                  <p className="text-gray-600 text-sm mt-1">10 October 2022</p>
                  <p className="text-gray-700 mt-2">
                    The Bioolympiad, held on 10th October 2022, was an intellectually stimulating event designed to encourage and assess the scientific aptitude and subject knowledge of undergraduate and postgraduate students in the field of Life Sciences.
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
                  <li>The Department of Biotechnology aims to be a Centre of Excellence in the field of Biotechnology.</li>
                  <li>To prepare students for the competitive field of science with a curriculum and syllabi crafted to impart current advancements in biotechnology along with fundamental research knowledge.</li>
                  <li>To educate, train, and develop cutting-edge bio-specialists capable of discovery, design, and delivery of solutions to improve the quality of human life and the environment.</li>
                  <li>To nurture young minds to innovate in biotechnology and provide solutions for health, agriculture, and environmental technologies.</li>
                  <li>To create opportunities for multi-disciplinary education, training, and research in biotechnology.</li>
                  <li>To mold individuals who will be catalysts in nation-building and advance biotechnology research, education, and industry for the benefit of society.</li>
                </ul>
              </p>
            </div>

            {/* Mission */}
            <div className="mb-6">
              <h3 className="text-2xl font-semibold text-black mb-2">Mission</h3>
              <p className="text-gray-700">
                <ul className="list-disc list-inside text-gray-700 space-y-1 font-medium">
                  <li>Develop the department as a resource center for biotechnology information and education by providing quality education and updated technical skills.</li>
                  <li>To instill a spirit of innovation and creativity in young minds with sound research aptitude.</li>
                  <li>Provide students and staff with an environment to nurture scientific temperament for problem-solving and technological advancement.</li>
                  <li>Generate a learning ground with impetus to interdisciplinary education and collaboration in various fields of life sciences.</li>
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
                    title: "Laboratory",
                    desc: "The Biotechnology Laboratory is designed to provide students with hands-on training in advanced biological techniques. It is equipped with modern instruments such as microscopes, centrifuges, incubators, autoclaves, and electrophoresis units to carry out experiments in microbiology, molecular biology, and genetic engineering. Students are trained in cell culture, DNA extraction, protein analysis, and microbial studies. The lab fosters research-oriented learning and innovation while maintaining strict safety and hygiene standards. It encourages students to apply biotechnology concepts in healthcare, agriculture, and environmental sciences, thereby bridging the gap between theory and practical application."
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
                    <p className="text-gray-700 font-medium leading-relaxed text-justify">{infra.desc}</p>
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
          Department of Bio-Technology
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

export default BioTechnology;
