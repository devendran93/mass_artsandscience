import { useState } from 'react';

const coursesData = {
  Undergraduate: [
    { degree: 'B.A', category: 'English', intake: 120},
    { degree: 'B.A', category: 'Defence & Strategic Studies', intake: 60},
    { degree: 'B.B.A', category: 'Business Administration', intake: 60},
    { degree: 'B.Com', category: 'Commerce', intake: 120},
    { degree: 'B.Com', category: 'Computer Application', intake: 60},
    { degree: 'B.C.A', category: 'Computer Application', intake: 120},
    { degree: 'B.Sc', category: 'Computer Science', intake: 60},
    { degree: 'B.Sc', category: 'Software Development', intake: 60},
    { degree: 'B.Sc', category: 'Information Technology', intake: 60},
    { degree: 'B.Sc', category: 'Chemistry', intake: 40},
    { degree: 'B.Sc', category: 'Bio-Chemistry', intake: 40},
    { degree: 'B.Sc', category: 'Bio-Technology', intake: 40},
    { degree: 'B.Sc', category: 'Microbiology', intake: 40},
    { degree: 'B.Sc', category: 'Mathematics', intake: 60},
    { degree: 'B.Sc', category: 'Physics', intake: 40},
    { degree: 'B.Sc', category: 'Artificial Intelligence & Machine Learning', intake: 60},
  ],
  Postgraduate: [
    { degree: 'M.A', category: 'English', intake: 30},
    { degree: 'M.Com', category: 'Commerce', intake: 30},
    { degree: 'M.Sc', category: 'Computer Science', intake: 30},
    { degree: 'M.Sc', category: 'Bio-Technology', intake: 25},
    { degree: 'M.Sc', category: 'Microbiology', intake: 25},
    { degree: 'M.Sc', category: 'Mathematics', intake: 35},
    { degree: 'M.Sc', category: 'Chemistry', intake: 25},
    { degree: 'M.B.A', category: 'Business Administration', intake: 120},
    { degree: 'M.C.A', category: 'Computer Application', intake: 60},
  ],
  Research: [
    { degree: 'Ph.D', category: 'English', students: '-' },
    { degree: 'Ph.D', category: 'Computer Science', students: '-' },
    { degree: 'Ph.D', category: 'Management', students: '-' },
  ],
  Diploma: [
    { degree: 'Diploma', category: 'Diploma in Medical Laboratory Technology (DMLT)', students: '-' },
  ],
};

const Courses = () => {
  const [activeTab, setActiveTab] = useState('Undergraduate');

  // Determine label based on active tab
  const isResearch = activeTab === 'Research';
  const isDiploma = activeTab === 'Diploma';
  const label = isDiploma ? 'Batches' : isResearch ? 'No. of Students' : 'Intake';

  return (
    <main className="p-4">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Courses Offered</h1>
      </div>

      <div className="flex justify-center gap-3 mb-4 flex-wrap">
        {Object.keys(coursesData).map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 border rounded-md text-lg font-extrabold transition-all duration-200 ${
              activeTab === tab
                ? 'bg-fuchsia-900 text-white shadow-md'
                : 'bg-white text-[#0B2E33] hover:bg-[#F1F5F9]'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full max-w-6xl mx-auto text-md font-bold border border-gray-300">
          <thead className="bg-fuchsia-900 text-white">
            <tr>
              <th className="p-2 border">S.No</th>
              <th className="p-2 border">Degree</th>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">{label}</th>
            </tr>
          </thead>
          <tbody>
            {coursesData[activeTab].map((course, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="p-2 border border-black text-center">{index + 1}</td>
                <td className="p-2 border border-black">{course.degree}</td>
                <td className="p-2 border border-black">{course.category}</td>
                <td className="p-2 border border-black text-center">
                  {isResearch ? course.students : course.intake}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Courses;
