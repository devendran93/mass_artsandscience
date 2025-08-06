import { useState } from "react";
import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience2";

// COMMITTE DETAILS
const committees = [
    { id: 1, name: "Discipline Committee", 
        members:[
                { name: "Dr.Manimozhi", role: "Convener" }, 
                { name: "Mr.S. Rajini", role: "Member" },
                { name: "Mrs.K. Devika", role: "Member" },
                { name: "Mrs.B. Deepa", role: "Member" },
                { name: "Mr.K. Ayyappan", role: "Member" },
                { name: "Dr.R. Mathialagan", role: "Member" },
                { name: "Ms.D. Chitra", role: "Member" },
                { name: "Mr.G. Krishnan", role: "Member" },
                { name: "Mr.N Arivarasan", role: "Member" }
                ],
    },

    { id: 2, name: "Fine Arts Committee", 
        members:[
            { name: "", role: "" }, 
        ],
    },
  
    { id: 3, name: "Examination Committee",
        members:[
                    { name: "Mr.G. Boovananthan", role: "Convener" }, 
                ],
    },

    { id: 4, name: "Research & Development",
        members:[
                    { name: "Dr.R. Mathialagan", role: "Member" }, 
                ],
    },

    { id: 5, name: "Student Counselors",
        members:[
                    { name: "Mrs.K. Devika", role: "Convener" }, 
                    { name: "Mr.K. Vimalanathan", role: "Member" }, 
                ],
    },

    { id: 6, name: "IQAC & NAAC",
        members:[
                    { name: "Mr.S. Rajini", role: "Convener" }, 
                ],
    },

    { id: 7, name: "AISHE Nodal Officer",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 8, name: "Youth Red Cross Programme Officer",
        members:[
                    { name: "Dr.P. Iyyappan", role: "Convener" }, 
                ],
    },

    { id: 9, name: "Consumer Production Council Co-Ordinator",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 10, name: "IECD Programme Co-Ordinator",
        members:[
                    { name: "Mr.G. Krishnan", role: "Convener" }, 
                ],
    },

    { id: 11, name: "Scholarship Committee",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 12, name: "Alumni Association Incharge",
        members:[
                    { name: "Mr.G. Krishnan", role: "Convener" }, 
                ],
    },

    { id: 13, name: "Souvenir Committee",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convener" },
                ],
    },

    { id: 14, name: "Games and Sports Committee",
        members:[
                    { name: "Mr.N. Arivarasan ", role: "Member" }, 
                ],
    },

    { id: 15, name: "Time Table Committee",
        members:[
                    { name: "Ms.D. Chitra", role: "Member" }, 
                ],
    },

    { id: 16, name: "Cultural Committee",
        members:[
                    { name: "Ms.G. Sarmathi", role: "Convener" }, 
                    { name: "Ms.K. Saranya", role: "Member" }, 
                ],
    },

    { id: 17, name: "Placement Co-Ordinators",
        members:[
                    { name: "Mr.K. Vimalanathan", role: "Convener" }, 
                ],
    },

    { id: 18, name: "Anti-Ragging Committee",
        members:[
                    { name: "Dr.K. Saravanan", role: "Convener" }, 
                    { name: "Dr.Manimozhi", role: "Member" }, 
                    { name: "Mrs.K. Devika", role: "Member" }, 
                    { name: "Mrs.B. Deepa", role: "Member" }, 
                ],
    },

    { id: 19, name: "UBA Nodal Officer",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 20, name: "NSS Programme Officers",
        members:[
                    { name: "Mr.T. Gugan", role: "Convener" }, 
                ],
    },

    { id: 21, name: "Red Ribbon Club Programme Officer",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 22, name: "Exnora Programme Officer",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 23, name: "Women Cell Co-Ordinators",
        members:[
                    { name: "Mrs.B. Deepa", role: "Convener" }, 
                ],
    },

    { id: 24, name: "Alumni Association and Student Secretary",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 25, name: "Press & News Paper Committee",
        members:[
                    { name: "Dr.Manimozhi", role: "Convener" }, 
                    { name: "Mr.S. Rajini", role: "Member" }, 
                ],
    },

    { id: 26, name: "Rotaract Club",
        members:[
                    { name: "", role: "" }, 
                ],
    },

    { id: 27, name: "Internal Committee",
        members:[
                    { name: "Mr.K. Ayyappan", role: "Convener" },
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
            className="bg-lime-400 p-6 rounded-lg sm:w-96 relative"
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
                    <td className="py-2 px-4 border-b border-black">{member.name}</td>
                    <td className="py-2 px-4 border-b border-black">{member.role}</td>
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
