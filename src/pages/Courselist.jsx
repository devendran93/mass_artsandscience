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
    { degree: 'B.Sc', category: 'Maths', intake: 60},
    { degree: 'B.Sc', category: 'Physics', intake: 40},
    { degree: 'B.Sc', category: 'Artificial Intelligence & Machine Learning', intake: 60},
  ],
  Postgraduate: [
    { degree: 'M.A', category: 'English', intake: 30},
    { degree: 'M.Com', category: 'Commerce', intake: 30},
    { degree: 'M.Sc', category: 'Computer Science', intake: 30},
    { degree: 'M.Sc', category: 'Bio-Technology', intake: 25},
    { degree: 'M.Sc', category: 'Microbiology', intake: 25},
    { degree: 'M.Sc', category: 'Maths', intake: 35},
    { degree: 'M.Sc', category: 'Chemistry', intake: 25},
    { degree: 'M.B.A', category: 'Business Administration', intake: 120},
    { degree: 'M.C.A', category: 'Computer Application', intake: 60},
  ],
  Research: [
    { degree: 'Ph.D', category: 'English', intake: '-' },
    { degree: 'Ph.D', category: 'Computer Science', intake: '-'},
    { degree: 'Ph.D', category: 'Management', intake: '-'},
  ],
  Diploma: [
    { degree: 'Diploma', category: 'Medical Laboratory Technology', intake: '-' },
  ],
};

const Courses = () => {
  const [activeTab, setActiveTab] = useState('Undergraduate');

  return (
    <main className="p-4">
      <h1 className="text-3xl font-bold text-center mb-6">COURSES OFFERED</h1>
      <div className="flex justify-center gap-3 mb-4 flex-wrap">
        {Object.keys(coursesData).map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 border rounded-md text-md font-medium transition-all duration-200 ${
              activeTab === tab
                ? 'bg-[#0B2E33] text-white shadow-md'
                : 'bg-white text-[#0B2E33] hover:bg-[#F1F5F9]'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full max-w-6xl mx-auto text-md font-medium border border-gray-300">
          <thead className="bg-[#0B2E33] text-white">
            <tr>
              <th className="p-2 border">S.No</th>
              <th className="p-2 border">Degree</th>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Intake</th>
            </tr>
          </thead>
          <tbody>
            {coursesData[activeTab].map((course, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="p-2 border text-center">{index + 1}</td>
                <td className="p-2 border">{course.degree}</td>
                <td className="p-2 border">{course.category}</td>
                <td className="p-2 border text-center">{course.intake}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Courses;
