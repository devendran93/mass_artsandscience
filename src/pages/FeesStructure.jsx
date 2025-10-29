import { useState } from 'react';

const coursesData = {
  Undergraduate: [
    { degree: 'B.A', category: 'English Literature', intake: 120, admission: 2500, fees: 7000 },
    { degree: 'B.A', category: 'Defence & Strategic Studies', intake: 60, admission: 2500, fees: 10000 },
    { degree: 'B.B.A', category: 'Business Administration', intake: 60, admission: 2500, fees: 10000 },
    { degree: 'B.Com', category: 'Commerce', intake: 120, admission: 2500, fees: 10000 },
    { degree: 'B.Com', category: 'Computer Application', intake: 60, admission: 2500, fees: 10000 },
    { degree: 'B.C.A', category: 'Computer Application', intake: 120, admission: 2500, fees: 10000 },
    { degree: 'B.Sc', category: 'Computer Science', intake: 60, admission: 2500, fees: 10000 },
    { degree: 'B.Sc', category: 'Software Development', intake: 60, admission: 2500, fees: 9000 },
    { degree: 'B.Sc', category: 'Information Technology', intake: 60, admission: 2500, fees: 9000 },
    { degree: 'B.Sc', category: 'Chemistry', intake: 40, admission: 2500, fees: 8000 },
    { degree: 'B.Sc', category: 'Bio-Chemistry', intake: 40, admission: 2500, fees: 10000 },
    { degree: 'B.Sc', category: 'Bio-Technology', intake: 40, admission: 2500, fees: 10000 },
    { degree: 'B.Sc', category: 'Microbiology', intake: 40, admission: 2500, fees: 10000 },
    { degree: 'B.Sc', category: 'Mathematics', intake: 60, admission: 2500, fees: 8000 },
    { degree: 'B.Sc', category: 'Physics', intake: 40, admission: 2500, fees: 8000 },
    { degree: 'B.Sc', category: 'Artificial Intelligence & Machine Learning', intake: 60, admission: 2500, fees: 12000 },
  ],
  Postgraduate: [
    { degree: 'M.A', category: 'English', intake: 30, admission: 2500, fees: 10000 },
    { degree: 'M.Com', category: 'Commerce', intake: 30, admission: 2500, fees: 10000 },
    { degree: 'M.Sc', category: 'Computer Science', intake: 30, admission: 2500, fees: 10000 },
    { degree: 'M.Sc', category: 'Bio-Technology', intake: 25, admission: 2500, fees: 10000 },
    { degree: 'M.Sc', category: 'Microbiology', intake: 25, admission: 2500, fees: 10000 },
    { degree: 'M.Sc', category: 'Mathematics', intake: 35, admission: 2500, fees: 10000 },
    { degree: 'M.Sc', category: 'Chemistry', intake: 25, admission: 2500, fees: 10000 },
    { degree: 'M.B.A', category: 'Business Administration', intake: 120, admission: 2500, fees: 17500 },
    { degree: 'M.C.A', category: 'Computer Application', intake: 60, admission: 2500, fees: 15000 },
  ],
  Research: [
    { degree: 'Ph.D', category: 'English', intake: '-', admission: '', fees: '' },
    { degree: 'Ph.D', category: 'Computer Science', intake: '-', admission: '', fees: '' },
    { degree: 'Ph.D', category: 'Management', intake: '-', admission: '', fees: '' },
  ],
  Diploma: [
    { degree: 'Diploma', category: 'Diploma in Medical Laboratory Technology (DMTL)', intake: '-', admission: '', fees: '6000' },
  ],
};

const FeesStructure = () => {
  const [activeTab, setActiveTab] = useState('Undergraduate');
  const isResearch = activeTab === 'Research';
  const isDiploma = activeTab === 'Diploma';
  const label = isDiploma ? 'Batches' : isResearch ? 'No. of Students' : 'Intake';
  const fees = isDiploma ? 'Yearly Fees' : 'Semester Fees';

  return (
    <main className="p-4">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Fees Structure</h1>
      </div>
      <div className="flex justify-center gap-3 mb-4 flex-wrap">
        {Object.keys(coursesData).map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 border rounded-md text-lg font-bold transition-all duration-200 ${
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
              <th className="p-2 border">Admission Fees</th>
              <th className="p-2 border">{fees}</th>
            </tr>
          </thead>
          <tbody>
            {coursesData[activeTab].map((course, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="p-2 border border-black text-center">{index + 1}</td>
                <td className="p-2 border border-black">{course.degree}</td>
                <td className="p-2 border border-black">{course.category}</td>
                <td className="p-2 border border-black text-center">{course.intake}</td>
                <td className="p-2 border border-black text-center">
                  {course.admission ? `₹${course.admission.toLocaleString()}` : '-'}
                </td>
                <td className="p-2 border border-black text-center">
                  {course.fees ? `₹${course.fees.toLocaleString()}` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default FeesStructure;
