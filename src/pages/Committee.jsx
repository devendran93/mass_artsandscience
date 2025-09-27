import { useState } from "react";
import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience";

// COMMITTE DETAILS
const committees = [
    { id: 1, name: "Staff Secretary", 
        members:[
                { name: "Mr.K. Ayyappan", role: "Staff Secretary" }, 
                ],
    },

    { id: 2, name: "Steering Committee", 
        members:[
            { name: "All HOD's", role: "" }, 
        ],
    },
  
    { id: 3, name: "Athletic & Sports Club Committee",
        members:[
                    { name: "Mr.N. Liril Prakash", role: "Convenor" },
                    { name: "Mr.S. Jeba Christofer", role: "Member" }, 
                    { name: "Mr.G. Boovananthan", role: "Member" }, 
                    { name: "Mr.A. Thamaraiselvan", role: "Member" }, 
                    { name: "Mr.K. Sanjai Gandhi", role: "Member" },
                ],
    },

    { id: 4, name: "Schloarship Committee",
        members:[
                    { name: "Mr.T. Gugan", role: "Convenor" }, 
                ],
    },

    { id: 5, name: "Student Attendance Committee",
        members:[
                    { name: "Mrs.M. Kalaivani", role: "Convenor" }, 
                ],
    },

    { id: 6, name: "Time Table Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor" }, 
                    { name: "Mrs.S. Surya", role: "Member" },
                ],
    },

    { id: 7, name: "UBA",
        members:[
                    { name: "Mr.K. Vimalanathan", role: "Nodal Officer" }, 
                ],
    },

    { id: 8, name: "SIRD - State Institutions Rural Development",
        members:[
                    { name: "Mr.K. Vimalanathan", role: "Convenor" },
                    { name: "Dr.R. Mathialagan", role: "Member" },
                    { name: "Dr.S. Sathish", role: "Member" },
                    { name: "Mr.S. Santhoshkumar", role: "Member" },
                ],
    },

    { id: 9, name: "Vishaka Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor" },
                    { name: "Dr.R. Indra", role: "Member" },
                ],
    },

    { id: 10, name: "Women Cell",
        members:[
                    { name: "Ms.V. Renuka", role: "Co-Ordinator" }, 
                ],
    },

    { id: 11, name: "Youth Red Cross",
        members:[
                    { name: "Dr.B. Dhiviavalli", role: "Programmee Officer" }, 
                ],
    },

    { id: 12, name: "IQAC & NAAC",
        members:[
                    { name: "Dr.V. Manjula", role: "Co-Ordinator" }, 
                ],
    },

    { id: 13, name: "Management & Advisory Committee",
        members:[
                    { name: "Mrs.P. Vedanayaki", role: "Convenor" },
                ],
    },

    { id: 14, name: "Naan Muthalvan Scheme",
        members:[
                    { name: "Mrs.R. Keerthiga", role: "SPOC" }, 
                    { name: "Mr.A. Abul Faish", role: "Asst. SPOC" }, 
                ],
    },

    { id: 15, name: "NSS",
        members:[
                    { name: "Dr.R. Indra", role: "Programme Officer" },
                    { name: "Mrs.S. Geetha", role: "Asst. Programme Officer" }, 
                ],
    },

    { id: 16, name: "Note's of Lessons",
        members:[
                    { name: "Dr.M. Manimozhi", role: "Convenor" }, 
                ],
    },

    { id: 17, name: "Placement Cell",
        members:[
                    { name: "Mr.R. Vithishkumar", role: "Convenor" },
                    { name: "Mr.K. Vimalanathan", role: "Member" },
                    { name: "Mr.D. Sivanandam", role: "Member" },
                    { name: "Mrs.S. Geetha", role: "Member" },  
                ],
    },

    { id: 18, name: "Puthumai Pen Scheme",
        members:[ 
                    { name: "Mrs.B. Deepa", role: "Co-Ordinator" }, 
                ],
    },

    { id: 19, name: "Press and Newspaper Committee",
        members:[
                    { name: "Dr.M. Manimozhi", role: "Convenor" }, 
                    { name: "Dr.S. Sathish", role: "Member" }, 
                ],
    },

    { id: 20, name: "Research & Development Center",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Convenor" }, 
                    { name: "Dr.V. Mathangi", role: "Member" }, 
                ],
    },

    { id: 21, name: "Red Ribbon Club",
        members:[
                    { name: "Mrs.M. Keerthana", role: "Co-Ordinator" }, 
                ],
    },

    { id: 22, name: "Special Lectures Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor" }, 
                ],
    },

    { id: 23, name: "Students Counselors",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Convenor-Boys" },
                    { name: "Mrs.C. Mahalakshmi", role: "Convenor-Girls" },
                    { name: "Mr.K. Sanjai Gandhi", role: "Member" },
                ],
    },

    { id: 24, name: "Students Fees Committee",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convenor" },
                    { name: "Mrs.P. Vedanayagi", role: "Member" }, 
                ],
    },

    { id: 25, name: "College Bus Fees Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor" }, 
                    { name: "Dr.A. Devi", role: "Member" }, 
                ],
    },

    { id: 26, name: "Consumer Protection Council",
        members:[
                    { name: "Mrs.D. Padmapriya", role: "Co-Ordinator" }, 
                ],
    },

    { id: 27, name: "Discipline Committee (Boys)",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convenor-Boys" },
                    { name: "Dr.R. Mathialagan", role: "Member" }, 
                    { name: "Mr.S. Jeba Christofer", role: "Member" }, 
                    { name: "Dr.K. Murugan", role: "Member" }, 
                    { name: "Mr.S. Santhoshkumar", role: "Member" }, 
                    { name: "Men HOD's", role: "" }, 
                ],
    },

    { id: 28, name: "Discipline Committee (Girls)",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor-Girls" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mrs.R. Revathi", role: "Member" }, 
                    { name: "Mrs.S. Geetha", role: "Member" }, 
                    { name: "Women HOD's", role: "" }, 
                ],
    },

    { id: 29, name: "Examination Committee",
        members:[
                    { name: "Dr.V. Suganthi", role: "Convenor" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mr.S. Santhoshkumar", role: "Member" }, 
                    { name: "Mrs.A. Nandhini", role: "Member" }, 
                    { name: "Mrs.R. Vijayalakshmi", role: "Member" }, 
                ],
    },

    { id: 30, name: "Exnora",
        members:[
                    { name: "Ms.J. Arockia Mary", role: "Programme Officer" }, 
                ],
    },

    { id: 31, name: "Fine Arts (Eyal Isai Mandram - Club) Committee",
        members:[
                    { name: "Mrs.L. Bathmapriya", role: "Convenor" }, 
                    { name: "Ms.M. Anitha", role: "Member" }, 
                    { name: "Ms.S. Nivetha", role: "Member" }, 
                    { name: "Ms.M. Barkavi", role: "Member" }, 
                    { name: "Mrs.R. Kamala", role: "Member" }, 
                ],
    },

    { id: 32, name: "IECD",
        members:[
                    { name: "Mrs.R. Revathi", role: "Co-Ordinator" }, 
                ],
    },

    { id: 33, name: "ICC Committee",
        members:[
                    { name: "Mrs.R. Revathi", role: "Convenor" }, 
                ],
    },

    { id: 34, name: "Admission Committee",
        members:[
                    { name: "Dr.V. Manjula", role: "Convenor" },
                    { name: "Dr.V. Suganthi", role: "Member" }, 
                    { name: "Mr.K. Ayyappan", role: "Member" },
                    { name: "Mrs.K. Devika", role: "Member" }, 
                    { name: "Dr.A. Dhiviavalli", role: "Member" }, 
                ],
    },

    { id: 35, name: "Anti-Ragging Committee",
        members:[
                    { name: "Dr.K. Saravanan", role: "Chairperson" },
                    { name: "Physical Director", role: "Member" },
                    { name: "Student Co-ordinator", role: "Member" }, 
                    { name: "All HOD's", role: "Member" }, 
                ],
    },

    { id: 36, name: "Anti-Drug Awareness Committee",
        members:[
                    { name: "Mr.K. Sanjai Gandhi", role: "Convenor" }, 
                    { name: "Mr.A. Abul Faish", role: "Member" }, 
                ],
    },

    { id: 37, name: "Advisory Committee",
        members:[
                    { name: "Mrs.P. Vedanayagi", role: "Convenor" }, 
                ],
    },

    { id: 38, name: "AISHE",
        members:[
                    { name: "Mr.A. Thamaraiselvan", role: "Nodal Officer" }, 
                ],
    },

    { id: 39, name: "Alumni Association",
        members:[
                    { name: "Dr.V. Manjula", role: "Convenor" }, 
                    { name: "Mr.T. Gugan", role: "Student Secretary" }, 
                ],
    },

    { id: 40, name: "BDU - UMIS Scheme",
        members:[ 
                    { name: "Mrs.B. Deepa", role: "Convenor" }, 
                    { name: "Mrs.A. Pavithra", role: "Member" }, 
                ],
    },

    { id: 41, name: "Cultural Committee",
        members:[
                    { name: "Ms.J. Arockia Mary", role: "Convenor" }, 
                    { name: "Ms.K. Brathiusha", role: "Member" }, 
                    { name: "Mrs.J. Nisha Jerlin Robert", role: "Member" }, 
                    { name: "Ms.S. Kaviya", role: "Member" }, 
                ],
    },

    { id: 42, name: "Counselling Cell",
        members:[
                    { name: "Mr. A. Thamaraiselvan", role: "Convenor" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mrs.K. Devika", role: "Member" }, 
                    { name: "Dr.R. Mathialagan", role: "Member" },  
                    { name: "Mrs.M. Kalaivani", role: "Member" }, 
                ],
    },

    { id: 43, name: "AICTE",
        members:[
                    { name: "Dr.V. Manjula", role: "Convenor" }, 
                    { name: "Mr.R. Vithishkumar", role: "Member" }, 
                ],
    },

    { id: 44, name: "DST Committee",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Convenor" },  
                ],
    },

    { id: 45, name: "Flex Committee",
        members:[
                    { name: "Mr.R. Vithishkumar", role: "Convenor" },  
                ],
    },

    { id: 46, name: "Literature Club",
        members:[
                    { name: "Mrs.M. Pavithra", role: "Convenor" },  
                ],
    },

    { id: 47, name: "Leo Club",
        members:[
                    { name: "Mrs.S. Geetha", role: "Convenor" },  
                ],
    },

    { id: 48, name: "LMS Committee",
        members:[
                    { name: "Mrs.B. Sowmiya", role: "Convenor" },  
                ],
    },

    { id: 49, name: "NIRF & CSIR Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convenor" },  
                ],
    },

    { id: 50, name: "Tamil Puthalvan Scheme",
        members:[
                    { name: "Mr.S. Santhoshkumar", role: "Convenor" },  
                ],
    },

    { id: 51, name: "Website Committee",
        members:[
                    { name: "Mrs.R. Revathi", role: "Convenor" },
                    { name: "Mrs.B. Sowmiya", role: "Member" },   
                ],
    },

];

const Committee = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCommittee, setSelectedCommittee] = useState(null);

  const openModal = (committee) => {
    setSelectedCommittee(committee);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedCommittee(null);
  };

  return (
    <div className="p-6 sm:p-8">

      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Committees</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {committees.map((committee) => (
          <Motion.div
            key={committee.id}
            className="bg-gray-200 p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transform transition duration-300"
            onClick={() => openModal(committee)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.1 }}
          >
            <img
              src={`${BASE}/arts_images/images/committee.jpg`}
              alt={committee.name}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-bold text-center">{committee.name}</h3>
          </Motion.div>
        ))}
      </div>

      {/* Modal */}
      {isOpen && selectedCommittee && (
        <Motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
        >
          <Motion.div
            className="bg-white p-9 rounded-lg sm:w-96 relative"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.6 }}
            transition={{ duration: 0.2 }}
          >
            <button
              className="absolute top-2 right-2 text-black text-3xl"
              onClick={closeModal}
            >
              &times;
            </button>
            <h2 className="text-2xl font-semibold mb-4 text-black text-center">{selectedCommittee.name}</h2>
            <table className="min-w-full table-auto mb-4 text-black">
              <thead>
                <tr>
                  <th className="py-2 px-4 border-b border-black">Name</th>
                  <th className="py-2 px-4 border-b border-black">Role</th>
                </tr>
              </thead>
              <tbody>
                {selectedCommittee.members.map((member, index) => (
                  <tr key={index}>
                    <td className="py-2 px-2 font-medium border-b border-black">{member.name}</td>
                    <td className="py-2 px-2 font-medium border-b border-black">{member.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Motion.div>
        </Motion.div>
      )}
    </div>
  );
};

export default Committee;
