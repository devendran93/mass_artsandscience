import React from "react";

const BASE = "/mass_artsandscience2";

const teachingStaff = [
  {
    name: "Dr. Saravanan. K",
    image: "Saravanan_K.jpg",
    designation: "Principal",
    qualification: "M.Com., M.Phil., MBA., Ph.D., NET (UGC)",
  },
  {
    name: "Dr. Manimozhi. M",
    image: "Manimozhi.jpg",
    designation: "Asst. Prof. & HOD",
    qualification: "M.A., M.Phil., Ph.D.,",
  },
  {
    name: "Mr. Boovananathan. G",
    image: "Boovananathan.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., M.Phil., B.Ed.,",
  },
  {
    name: "Dr. Murugan K",
    image: "Murugan_K.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., M.Ed., M.Phil.,(Edu) Ph.D., NET.,",
  },
  {
    name: "Dr. Sathish S",
    image: "Sathish_S.jpg",
    designation: "Asst. Prof. of Tamil",
    qualification: "M.A., T.P.T., B.Ed., Ph.D.,",
  },
  {
    name: "Mr. Ayyappan. K",
    image: "Ayyappan_K.jpg",
    designation: "HOD Incharge / English",
    qualification: "MA., B.Ed., M.Phil.,",
  },
  {
    name: "Mr. Santhoshkumar. S",
    image: "Santhoshkumar_S.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Phil., M.Ed.,",
  },
  {
    name: "Mrs. Kalaivani M",
    image: "Kalaivani.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., B.Ed., D.Ted.,",
  },
  {
    name: "Mrs. Keerthana M",
    image: "Keerthana_M.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., B.Ed.,",
  },
  {
    name: "Mrs. Pavithra A",
    image: "Pavithra.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Ed.,",
  },
  {
    name: "Mr. Sivanandam D",
    image: "Sivanandam_D.jpg",
    designation: "Asst. Prof. of English",
    qualification: "M.A., M.Phil., B.Ed.,",
  },
  {
    name: "Mr. Kumaraguru. G",
    image: "Kumaraguru.jpg",
    designation: "Asst. Prof. of B.A., Defence",
    qualification: "M.A., Human Rights M.Phil, Ph.D., LLB",
  },
  {
    name: "Ms. Anitha. M",
    image: "Anitha_M.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "M.Com., M.Phil.,",
  },
  {
    name: "Mrs. Pathmapriya D",
    image: "Pathmapriya.jpg",
    designation: "HOD Incharge / BBA",
    qualification: "M.Com., M.Phil., B.Ed., MBA",
  },
  {
    name: "Mrs. Vijayalakshmi R",
    image: "Vijayalakshmi.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "M.B.A., M.Com.,",
  },
  {
    name: "Dr. Suganthi K",
    image: "Suganthi_K.jpg",
    designation: "HOD Incharge / Commerce",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. Mathangi. V",
    image: "Mathangi_V.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., Ph.D., NET",
  },
  {
    name: "Ms. Arockia Mary J",
    image: "Arockiamary_J.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil.,",
  },
    {
    name: "Ms. Bharkavi M",
    image: "Bharkavi.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com.,",
  },
  {
    name: "Mr. Abul Faish A",
    image: "Abul.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com.,",
  },
  {
    name: "Mrs. Nilavu R",
    image: "Nilavu.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil.,",
  },
  {
    name: "Dr. Devi A",
    image: "Devi_A.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. Dhiviavalli B",
    image: "Dhiviavalli.jpg",
    designation: "Asst. Prof. of Commerce",
    qualification: "M.Com., M.Phil., Ph.D.,",
  },
  {
    name: "Ms. Vijayakamashi V",
    image: "Vijayakamashi.jpg",
    designation: "Asst. Prof. of Commerce CA",
    qualification: "M.Com., CMA Inter",
  },
  {
    name: "Dr. Manjula V",
    image: "Manjula.jpg",
    designation: "Director of MBA",
    qualification: "M.B.A., M.Phil., PGDCA., Ph.D.,",
  },
  {
    name: "Mr. Vimalanathan. K",
    image: "Vimalanathan.jpg",
    designation: "Asst. Prof of MBA",
    qualification: "MBA., M.Phil.,",
  },
  {
    name: "Mrs. Kamala R",
    image: "Kamala_R.jpg",
    designation: "Asst. Prof of MBA",
    qualification: "M.Com., M.Phil., B.Ed.,",
  },
  {
    name: "Mr. Vithish Kumar. R",
    image: "Vithishkumar.jpg",
    designation: "HOD Incharge / BCA",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Ms. Brathiusha K",
    image: "Brathiusha.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "B.E.,",
  },
  {
    name: "Mrs. Revathi. R",
    image: "Revathi_R.jpg",
    designation: "HOD Incharge / Computer Science",
    qualification: "MCA., M.Phil., M.E, NET",
  },
  {
    name: "Mr. Thamaraiselvan. A",
    image: "Thamaraiselvan.jpg",
    designation: "HOD Incharge / AI and IT",
    qualification: "MCA., M.Phil.,",
  },
  {
    name: "Mrs. Nandhini A",
    image: "Nandhini_A.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc (CS)",
  },
  {
    name: "Mrs. Suriya G",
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
    name: "Ms. Kaviya S",
    image: "Kaviya_S.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc., (CS)",
  },
  {
    name: "Mrs. Sowmya B",
    image: "Sowmiya_B.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc., (SE)",
  },
  {
    name: "Mr. Rajasenan D",
    image: "Rajasenan.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc., (SE)",
  },
  {
    name: "Ms. Kaviya K",
    image: "Kaviya_K.jpg",
    designation: "Asst. Prof of Computer Science",
    qualification: "M.Sc., (CS)",
  },
  {
    name: "Dr. Ganesh Babu. M",
    image: "Ganeshbabu_M.jpg",
    designation: "Assr. Prof. of MBA",
    qualification: "M.B.A., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. Vani. G",
    image: "Vani_G.jpg",
    designation: "Assr. Prof. of MBA",
    qualification: "M.B.A., M.Phil., Ph.D.,",
  },
  {
    name: "Mrs. Devika. K",
    image: "Devika.jpg",
    designation: "Asst. Prof. & HOD-i/c",
    qualification: "M.Sc., M.Ed., M.Phil., M.A., (Education)",
  },
  {
    name: "Dr. Mathialagan. R",
    image: "Mathialagan.jpg",
    designation: "Asst. Prof. & HOD-i/c",
    qualification: "B.Ed., M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. Deepa. B",
    image: "Deepa.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Dr. Indra. R",
    image: "Indra.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., PGDCA., M.Phil., B.Ed., Ph.D.,",
  },
  {
    name: "Mrs. Keerthiga R",
    image: "Keerthiga_R.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., NET",
  },
  {
    name: "Mrs. Geetha S",
    image: "Geetha.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Mrs. Vinithra. G",
    image: "Vinithra_G.jpg",
    designation: "Asst. Prof. of Life Science",
    qualification: "M.Sc., B.Ed., PGDCA",
  },
  {
    name: "Dr. Bathmapriya. L",
    image: "Bathmapriya_L.jpg",
    designation: "Asst. Prof. of DMLT",
    qualification: "M.Sc., M.Phil., Ph.D.,",
  },
  {
    name: "Ms. Renuka. V",
    image: "Renuka.jpg",
    designation: "Asst. Prof. of Mathematics",
    qualification: "M.Sc., M.Phil.,",
  },
  {
    name: "Mr. Sanjai Gandhi. K",
    image: "Sanjaigandhi_K.jpg",
    designation: "HOD Incharge / Mathematics",
    qualification: "M.Sc., M.Phil., B.Ed.,",
  },
  {
    name: "Mrs. Vedanayagi. P",
    image: "Vedanayagi_P.jpg",
    designation: "HOD Incharge / Physics",
    qualification: "M.Sc., M.Phil., B.Ed.,",
  },
  {
    name: "Ms. N. Ishwarya",
    image: "Ishwarya_N.jpg",
    designation: "Asst. Prof. of BBA",
    qualification: "B.A (English)., MBA.,",
  },
  {
    name: "Mr. Pakkirisamy. M",
    image: "Pakkirisamy_M.jpg",
    designation: "Librarian",
    qualification: "MA, MLIS, M.Phil.,",
  },
  // Add more teaching staff...
];

const nonTeachingStaff = [
  {
    name: "Ms. Nivetha. S",
    image: "Nivetha_S.jpg",
    designation: "Lab Assistant",
    qualification: "M.Sc.,",
  },
  {
    name: "Mr. N. Liril Prakash",
    image: "Lirilprakash_N.jpg",
    designation: "Student Coordinator",
    qualification: "DECE., ",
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
