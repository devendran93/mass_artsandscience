import React from "react";

const BASE = "/mass_artsandscience";

const teachingStaff = [
  {
    name: "Dr. K. Saravanan",
    image: "Saravanan_K.jpg",
    designation: "Principal",
    qualification: "M.Com., M.Phil., MBA., Ph.D., NET (UGC)",
  },
  {
    name: "Dr. M. Manimozhi",
    image: "Manimozhi.jpg",
    designation: "Asst. Prof. & HOD of Tamil",
    qualification: "M.A., M.Phil., Ph.D., .NET.,",
  },
  {
    name: "Mr. G. Boovananathan",
    image: "Boovananathan.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., B.Ed., M.Phil., NET",
  },
  {
    name: "Dr. K. Murugan",
    image: "Murugan_K.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., M.Ed., M.Phil.,(Edu) Ph.D., NET.,",
  },
  {
    name: "Dr. S. Sathish",
    image: "Sathish_S.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., T.P.T., B.Ed., Ph.D.,",
  },
  {
    name: "Mr. K. Ayyappan",
    image: "Ayyappan_K.jpg",
    designation: "Asst. Prof. & HOD of English",
    qualification: "MA., B.Ed., M.Phil.,",
  },
  {
    name: "Mr. S. Santhoshkumar",
    image: "Santhoshkumar_S.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Phil., M.Ed.,",
  },
  {
    name: "Mrs. M. Kalaivani",
    image: "Kalaivani.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., B.Ed., D.Ted.,",
  },
  {
    name: "Mrs. M. Keerthana",
    image: "Keerthana_M.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., B.Ed.,",
  },
  {
    name: "Mrs. A. Pavithra",
    image: "Pavithra.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Ed.,",
  },
  {
    name: "Mr. D. Sivanandam",
    image: "Sivanandam_D.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Phil., B.Ed.,",
  },
  {
    name: "Mr. G. Kumaraguru",
    image: "Kumaraguru.jpg",
    designation: "Asst. Prof. & HOD of B.A., Defence",
    qualification: "M.A., Human Rights M.Phil, Ph.D., LLB",
  },
  {
    name: "Ms. M. Anitha",
    image: "Anitha_M.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "M.Com., M.Phil.,",
  },
  {
    name: "Mrs. R. Vijayalakshmi",
    image: "Vijayalakshmi.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "M.B.A., M.Com.,",
  },
  {
    name: "Ms. K. Manimekalai",
    image: "Manimekalai_K.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "M.Com.,",
  },
  {
    name: "Dr. K. Suganthi",
    image: "Suganthi_K.jpg",
    designation: "Asst. Prof. & HOD of Commerce",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. V. Mathangi",
    image: "Mathangi_V.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., Ph.D., NET",
  },
  {
    name: "Ms. J. Arockia Mary",
    image: "Arockiamary_J.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil.,",
  },
    {
    name: "Ms. M. Bharkavi",
    image: "Bharkavi.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com.,",
  },
  {
    name: "Mr. A. Abul Faish",
    image: "Abul.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com.,",
  },
  {
    name: "Dr. A. Devi",
    image: "Devi_A.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. B. Dhiviavalli",
    image: "Dhiviavalli.jpg",
    designation: "Asst. Prof. & HOD of Commerce CA",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Mrs. P. Nilavu",
    image: "Nilavu.jpg",
    designation: "Asst. Prof. of Commerce CA",
    qualification: "M.Com., M.Phil.,",
  },
  {
    name: "Mrs. R. Sathiavathy",
    image: "Sathiavathy.jpg",
    designation: "Asst. Prof. of Commerce CA",
    qualification: "M.Com.,",
  },
  {
    name: "Dr. V. Manjula",
    image: "Manjula.jpg",
    designation: "Director of MBA",
    qualification: "M.B.A., M.Phil., PGDCA., Ph.D.,",
  },
  {
    name: "Mr. K. Vimalanathan",
    image: "Vimalanathan.jpg",
    designation: "Asst. Prof of MBA",
    qualification: "MBA., M.Phil.,",
  },
  {
    name: "Mrs. R. Kamala",
    image: "Kamala_R.jpg",
    designation: "Asst. Prof of MBA",
    qualification: "M.Com., M.Phil., B.Ed.,",
  },
  {
    name: "Mr. R. Vithish Kumar",
    image: "Vithishkumar.jpg",
    designation: "Asst. Prof. & HOD of BCA & MCA",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Ms. K. Brathiusha",
    image: "Brathiusha.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "B.E.,",
  },
  {
    name: "Ms. S. Kaviya",
    image: "Kaviya_S.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "M.Sc., (CS)",
  },
  {
    name: "Mrs. B. Sowmiya",
    image: "Sowmiya_B.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "M.Sc., (SD)",
  },
  {
    name: "Mr. D. Rajasenan",
    image: "Rajasenan.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "M.Sc., (SD)",
  },
  {
    name: "Ms. K. Kaviya",
    image: "Kaviya_K.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "M.Sc., (CS)",
  },
  {
    name: "Mr. K. Sundaresan",
    image: "Sundaresan.jpg",
    designation: "Asst. Prof of BCA & MCA",
    qualification: "M.Sc. M.Ed., M.L.I.S.,",
  },
  {
    name: "Mrs. R. Revathi",
    image: "Revathi_R.jpg",
    designation: "Asst. Prof & HOD of Computer Science",
    qualification: "MCA., M.Phil., M.E, NET., SET.,",
  },
  {
    name: "Mr. A. Thamaraiselvan",
    image: "Thamaraiselvan.jpg",
    designation: "HOD Incharge / AI and IT",
    qualification: "MCA., M.Phil.,",
  },
  {
    name: "Mrs. A. Nandhini",
    image: "Nandhini_A.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc (CS)",
  },
  {
    name: "Mrs. G. Suriya",
    image: "Surya_G.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "MCA., M.Phil.,",
  },
  {
    name: "Mrs. Nisha Jerlin Robert",
    image: "Nishajerlin.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "MCA",
  },
  {
    name: "Dr. K. Devika",
    image: "Devika.jpg",
    designation: "Asst. Prof. & HOD of Chemistry",
    qualification: "M.Sc., M.Ed., M.Phil., M.A., (Education), Ph.D.,",
  },
  {
    name: "Ms. S. Nancy Sapthika",
    image: "Nancy.jpg",
    designation: "Asst. Prof. of Chemistry",
    qualification: "M.Sc (Chemistry).,",
  },
  {
    name: "Dr. R. Mathialagan",
    image: "Mathialagan.jpg",
    designation: "Asst. Prof. & HOD of Life Sciences",
    qualification: "B.Ed., M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. B. Deepa",
    image: "Deepa.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. R. Indra",
    image: "Indra.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., PGDCA., M.Phil., B.Ed., Ph.D.,",
  },
  {
    name: "Mrs. R. Keerthiga",
    image: "Keerthiga_R.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., NET(ICAR)",
  },
  {
    name: "Mrs. S. Geetha",
    image: "Geetha.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Mrs. G. Vinithra",
    image: "Vinithra_G.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., B.Ed., PGDCA",
  },
  {
    name: "Dr. L. Bathmapriya",
    image: "Bathmapriya_L.jpg",
    designation: "Asst. Prof. of DMLT",
    qualification: "M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Mr. K. Sanjai Gandhi",
    image: "Sanjaigandhi_K.jpg",
    designation: "Asst. Prof. & HOD of Mathematics",
    qualification: "M.Sc., M.Phil., B.Ed.,",
  },
  {
    name: "Ms. V. Renuka",
    image: "Renuka.jpg",
    designation: "Asst. Prof. of Mathematics",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Mrs. P. Vedanayagi",
    image: "Vedanayagi_P.jpg",
    designation: "Asst. Prof. & HOD of Physics",
    qualification: "M.Sc., M.Phil., B.Ed.,",
  },
  // Add more teaching staff...
];

const nonTeachingStaff = [
  {
    name: "Ms. S. Nivetha",
    image: "Nivetha_S.jpg",
    designation: "Lab Assistant",
    qualification: "M.Sc.,",
  },
  {
    name: "Mr. M. Pakkirisamy",
    image: "Pakkirisamy_M.jpg",
    designation: "Librarian",
    qualification: "MA, MLIS, M.Phil.,",
  },
  {
    name: "Mr. N. Liril Prakash",
    image: "Lirilprakash_N.jpg",
    designation: "Student Coordinator",
    qualification: "DECE.,",
  },
  {
    name: "Mr. Jeba Christofer",
    image: "Jebachristofer.jpg",
    designation: "Physical Directorr",
    qualification: "M.P.Ed.,",
  },
  {
    name: "Mr. Rabiudeen",
    image: "Rabiudeen.jpg",
    designation: "System Administrator",
    qualification: "B.E., (ECE)",
  },
  // Add more non-teaching staff...
];

const StaffTable = ({ title, staffList }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold text-blue-800 mb-4">{title}</h2>
    <div className="overflow-x-auto bg-white  border">
      <table className="min-w-full text-md font-medium text-left border-collapse border border-black">
        <thead className="bg-blue-100 border border-black text-lg text-gray-700">
          <tr>
            <th className="border border-black px-3 py-2">S.No</th>
            <th className="border border-black px-3 py-2">Photo</th>
            <th className="border border-black px-3 py-2">Name</th>
            <th className="border border-black px-3 py-2">Designation</th>
            <th className="border border-black px-3 py-2">Qualification</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border border-black px-3 py-2 text-center">{index + 1}</td>
              <td className="border border-black px-3 py-2 text-center">
                <div className="w-20 h-25 mx-auto overflow-hidden">
                  <img
                    src={`${BASE}/arts_images/staff/${staff.image}`}
                    alt={staff.name}
                    className="w-full h-full object-cover "
                  />
                </div>
              </td>
              <td className="border border-black px-3 py-2">{staff.name}</td>
              <td className="border border-black px-3 py-2">{staff.designation}</td>
              <td className="border border-black px-3 py-2">{staff.qualification}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const Faculty = () => {
  return (
    <div className="bg-gray-100 min-h-screen text-center p-6">
      <StaffTable title="Teaching Staff" staffList={teachingStaff} />
      <StaffTable title="Non-Teaching Staff" staffList={nonTeachingStaff} />
    </div>
  );
};

export default Faculty;
