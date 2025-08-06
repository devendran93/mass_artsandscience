import { FaCheckCircle, FaExclamationCircle, FaUserCheck, FaCalendarAlt } from "react-icons/fa";

const AttendanceNorms = () => {
  return (
    <div className="max-w-5xl mx-auto my-5 p-6 bg-white border-x-4 border-[#0B2E33] shadow-lg rounded-lg">
      <h1 className="text-4xl font-bold text-center text-[#0B2E33] mb-8">
        Attendance Norms
      </h1>

      {/* Card Design */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Attendance Policy */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-blue-500">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3 flex items-center gap-2">
            <FaUserCheck /> Attendance Policy
          </h2>
          <p>
            Regular attendance in classrooms, laboratories, and scheduled activities such as 
            Value Education, NCC, NSS, and Games is mandatory.
          </p>
        </div>

        {/* Medical Absence */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-green-500">
          <h2 className="text-2xl font-semibold text-green-600 mb-3 flex items-center gap-2">
            <FaCheckCircle /> Medical Absence
          </h2>
          <p>
            In case of illness, students must submit a <b>medical certificate</b> at the earliest.
          </p>
        </div>

        {/* Re-opening Day Rule */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-yellow-500">
          <h2 className="text-2xl font-semibold text-yellow-600 mb-3 flex items-center gap-2">
            <FaCalendarAlt /> Re-opening Day Rule
          </h2>
          <p>
            Students must be present on the <b>re-opening day</b> of each semester. 
            Absence without valid reason will incur a <b>fine</b>.
          </p>
        </div>

        {/* Attendance Requirement */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-pink-500">
          <h2 className="text-2xl font-semibold text-pink-600 mb-3 flex items-center gap-2">
            <FaCheckCircle /> Minimum Attendance
          </h2>
          <p>
            A minimum of <b>75% attendance</b> per course is required to appear for the 
            <b> End Semester Examination.</b>
          </p>
        </div>

        {/* Special Attendance Conditions */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-purple-500">
          <h2 className="text-2xl font-semibold text-purple-600 mb-3 flex items-center gap-2">
            <FaUserCheck /> Special Attendance Conditions
          </h2>
          <ul className="list-disc list-inside ml-4">
            <li>
              Students with <b>65% - 75%</b> attendance due to NSS/Sports may be eligible 
              for exams with coordinator approval.
            </li>
            <li>
              Students with <b>65% - 75%</b> attendance due to long-term illness 
              (3+ weeks) can appear for exams with a medical certificate.
            </li>
          </ul>
        </div>

        {/* Less Than 50% Attendance */}
        <div className="p-5 bg-white shadow-md rounded-lg border-l-4 border-red-500">
          <h2 className="text-2xl font-semibold text-red-600 mb-3 flex items-center gap-2">
            <FaExclamationCircle /> Below 50% Attendance
          </h2>
          <ul className="list-disc list-inside ml-4">
            <li>
              Students with <b>less than 50%</b> attendance in one semester must repeat 
              the semester after the final term.
            </li>
            <li>
              Students with <b>less than 50%</b> attendance in multiple semesters must 
              repeat the required number of semesters.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default AttendanceNorms;
