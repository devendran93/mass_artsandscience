import { useState } from "react";
import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience2";

// COMMITTE DETAILS
const committees = [
    { id: 1, name: "Staff Secretary", 
        members:[
                { name: "Mr.K. Ayyappan", role: "Member" }, 
                ],
    },

    { id: 2, name: "Steering Committee", 
        members:[
            { name: "All HOD's", role: "" }, 
        ],
    },
  
    { id: 3, name: "Sports and Games Committee",
        members:[
                    { name: "Mr.N. Liril Prakash", role: "Convener" },
                    { name: "Mr.M. Amarnath", role: "Member" }, 
                    { name: "Mr.G. Boovananthan", role: "Member" }, 
                    { name: "Mr.A. Thamaraiselvan", role: "Member" }, 
                    { name: "Mr.K. Sanjai Gandhi", role: "Member" },
                ],
    },

    { id: 4, name: "Schlorship Committee",
        members:[
                    { name: "Mr.T. Gugan", role: "Convener" }, 
                ],
    },

    { id: 5, name: "Student Attendance Committee",
        members:[
                    { name: "Mrs.M. Kalaivani", role: "Member" }, 
                    { name: "Ms.V. Vijayalakshmi", role: "Member" }, 
                ],
    },

    { id: 6, name: "Time Table Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener" }, 
                    { name: "Mrs.S. Surya", role: "Member" },
                ],
    },

    { id: 7, name: "UBA Nodal Officer",
        members:[
                    { name: "Mr.K. Vimalanathan", role: "Convener" }, 
                ],
    },

    { id: 8, name: "SIRD - State Institutions Rural Development",
        members:[
                    { name: "Mr.K. Vimalanathan", role: "Convener" },
                    { name: "Dr.R. Mathialagan", role: "Member" },
                    { name: "Dr.S. Sathish", role: "Member" },
                    { name: "Mr.S. Sathishkumar", role: "Member" },
                ],
    },

    { id: 9, name: "Visaka Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener" },
                    { name: "Dr.R. Indra", role: "Member" },
                ],
    },

    { id: 10, name: "Women Cell Co-Ordinators",
        members:[
                    { name: "Ms.V. Renuka", role: "Convener" }, 
                ],
    },

    { id: 11, name: "Youth Red Cross Programmee Officer",
        members:[
                    { name: "Dr.B. Dhiviavalli", role: "Convener" }, 
                ],
    },

    { id: 12, name: "IQAC & NAAC Incharge",
        members:[
                    { name: "Dr.V. Manjula", role: "Convener" }, 
                ],
    },

    { id: 13, name: "Management Committee",
        members:[
                    { name: "Mrs.P. Vedanayaki", role: "Convener" },
                ],
    },

    { id: 14, name: "Naan Muthalvan Programme Officer",
        members:[
                    { name: "Mrs.R. Keerthiga", role: "Convener" }, 
                    { name: "Mr.A. Abul Faish", role: "Member" }, 
                ],
    },

    { id: 15, name: "NSS Programme Officers",
        members:[
                    { name: "Dr.R. Indra", role: "Convener" },
                    { name: "Mrs.S. Geetha", role: "Member" }, 
                ],
    },

    { id: 16, name: "Note's of Lessons",
        members:[
                    { name: "Dr.M. Manimozhi", role: "Convener" }, 
                ],
    },

    { id: 17, name: "Placement Co-Ordinators",
        members:[
                    { name: "Mr.R. Vithishkumar", role: "Convener" },
                    { name: "Mr.K. Vimalanathan", role: "Member" },
                    { name: "Mr.D. Sivanandam", role: "Member" },
                    { name: "Mrs.S. Geetha", role: "Member" },  
                ],
    },

    { id: 18, name: "Puthumai Pen Scheme",
        members:[ 
                    { name: "Mrs.B. Deepa", role: "Convener" }, 
                ],
    },

    { id: 19, name: "Press and Newspaper Committee",
        members:[
                    { name: "Dr.M. Manimozhi", role: "Convener" }, 
                    { name: "Dr.S. Sathish", role: "Member" }, 
                ],
    },

    { id: 20, name: "Research & Development Center Incharge",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Convener" }, 
                    { name: "Dr.V. Mathangi", role: "Member" }, 
                ],
    },

    { id: 21, name: "Red Ribbon Club Programme Officer",
        members:[
                    { name: "Mrs.M. Keerthana", role: "Convener" }, 
                ],
    },

    { id: 22, name: "Special Lectures Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener" }, 
                ],
    },

    { id: 23, name: "Students Counselors",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Convener-Boys" },
                    { name: "Mrs.C. Mahalakshmi", role: "Convener-Girls" },
                    { name: "Mr.K. Sanjai Gandhi", role: "Member" },
                ],
    },

    { id: 24, name: "Students Fees Committee",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convener" },
                    { name: "Mrs.P. Vedanayagi", role: "Member" }, 
                ],
    },

    { id: 25, name: "College Bus Fees Committee",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener" }, 
                    { name: "Dr.A. Devi", role: "Member" }, 
                ],
    },

    { id: 26, name: "Consumer Protection Council Co-Ordinator",
        members:[
                    { name: "Mrs.D. Padmapriya", role: "Convener" }, 
                ],
    },

    { id: 27, name: "Disciple Committee (Boys)",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convener-Boys" },
                    { name: "Dr.R. Mathialagan", role: "Member" }, 
                    { name: "Mr.M. Amarnath", role: "Member" }, 
                    { name: "Dr.K. Murugan", role: "Member" }, 
                    { name: "Mr.S. Santhoshkumar", role: "Member" }, 
                    { name: "Men HOD's", role: "" }, 
                ],
    },

    { id: 28, name: "Disciple Committee (Girls)",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener-Girls" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mrs.S. Geetha", role: "Member" }, 
                    { name: "Mr.R. Revathi", role: "Member" }, 
                    { name: "Women HOD's", role: "" }, 
                ],
    },

    { id: 29, name: "Examination Committee",
        members:[
                    { name: "Dr.V. Suganthi", role: "Convener" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mr.S. Santhoshkumar", role: "Member" }, 
                    { name: "Mrs.A. Nandhini", role: "Member" }, 
                    { name: "Mrs.R. Vijayalakshmi", role: "Member" }, 
                ],
    },

    { id: 30, name: "Exnora Programme Officer",
        members:[
                    { name: "Ms.J. Arockia Mary", role: "Convener" }, 
                ],
    },

    { id: 31, name: "Fine Arts Committee",
        members:[
                    { name: "Mrs.L. Bathmapriya", role: "Convener" }, 
                    { name: "Ms.M. Anitha", role: "Member" }, 
                    { name: "Ms.S. Nivetha", role: "Member" }, 
                    { name: "Ms.M. Barkavi", role: "Member" }, 
                    { name: "Mrs.R. Kamala", role: "Member" }, 
                ],
    },

    { id: 32, name: "IECD Programmee Co-Ordinator",
        members:[
                    { name: "Mr.R. Revathi", role: "Convener" }, 
                ],
    },

    { id: 33, name: "ICC Committee",
        members:[
                    { name: "Mr.R. Revathi", role: "Convener" }, 
                ],
    },

    { id: 34, name: "Admission Committee",
        members:[
                    { name: "Dr.V. Manjula", role: "Convener" },
                    { name: "Dr.V. Suganthi", role: "Member" }, 
                    { name: "Mr.K. Ayyappan", role: "Member" },
                    { name: "Mrs.K. Devika", role: "Member" }, 
                    { name: "Dr.A. Dhiviavalli", role: "Member" }, 
                ],
    },

    { id: 35, name: "Anti-Ragging Committee",
        members:[
                    { name: "Dr.K. Saravanan", role: "Pricipal" },
                    { name: "Student Co-ordinator", role: "" }, 
                    { name: "Physical Director", role: "" },
                    { name: "All HOD's", role: "" }, 
                ],
    },

    { id: 36, name: "Anti-Drug Committee",
        members:[
                    { name: "Mr.K. Sanjai Gandhi", role: "Convener" }, 
                    { name: "Mr.A. Abul Faish", role: "Member" }, 
                ],
    },

    { id: 37, name: "Advisory Committee",
        members:[
                    { name: "Mrs.P. Vedanayagi", role: "Convener" }, 
                ],
    },

    { id: 38, name: "AISHE Nodal Officer",
        members:[
                    { name: "Mr.A. Thamaraiselvan", role: "Convener" }, 
                ],
    },

    { id: 39, name: "Alumni Association & Student Secretary",
        members:[
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mr.T. Gugan", role: "Member" }, 
                ],
    },

    { id: 40, name: "BDU - UMIS Scheme",
        members:[ 
                    { name: "Mrs.B. Deepa", role: "Member" }, 
                    { name: "Mrs.A. Pavithra", role: "Member" }, 
                ],
    },

    { id: 41, name: "Cultural Committee",
        members:[
                    { name: "Ms.J. Arockia Mary", role: "Member" }, 
                    { name: "Ms.K. Brathiusha", role: "Member" }, 
                    { name: "Mrs.J. Nisha Jerlin Robert", role: "Member" }, 
                    { name: "Ms.M. Amritha", role: "Member" }, 
                    { name: "Ms.S. Kaviya", role: "Member" }, 
                ],
    },

    { id: 42, name: "Counselling & Grievance Redressal Committee",
        members:[
                    { name: "Mr. A. Thamaraiselval", role: "Convener" }, 
                    { name: "Dr.V. Manjula", role: "Member" }, 
                    { name: "Mrs.K. Devika", role: "Member" }, 
                    { name: "Dr.R. Mathialagan", role: "Member" }, 
                    { name: "Mrs.C. Mahalakshmi", role: "Member" }, 
                    { name: "Mrs.M. Kalaivani", role: "Member" }, 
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
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Committees</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {committees.map((committee) => (
          <Motion.div
            key={committee.id}
            className="bg-white p-4 rounded-lg shadow-lg cursor-pointer hover:scale-105 transform transition duration-300"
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
            className="bg-white p-6 rounded-lg sm:w-96 relative"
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
            <h2 className="text-2xl font-semibold mb-4 text-black text-center">Members</h2>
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
                    <td className="py-2 px-4 font-bold border-b border-black">{member.name}</td>
                    <td className="py-2 px-4 font-bold border-b border-black">{member.role}</td>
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
