import { motion as Motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

const BASE = "/mass_artsandscience";

const approvalOrders = [
  { id: 1, name: "GOVT. Order", link: "/arts_images/pdf/Govt Orders/gvtapproval.pdf" },
  { id: 2, name: "DTCP Revised Order - 2026", link: "/arts_images/pdf/Govt Orders/dtcp2026.pdf" },
  { id: 3, name: "DTCP - 2025", link: "/arts_images/pdf/Govt Orders/dtcp2025.pdf" },
  { id: 4, name: "Affiliation 2005", link: "/arts_images/pdf/Govt Orders/first provisional 2005.pdf" },
  { id: 5, name: "Permanent Affiliation", link: "/arts_images/pdf/Govt Orders/permanent.pdf" },
  { id: 6, name: "M.Phil Approval", link: "/arts_images/pdf/Govt Orders/mphil.pdf" },
  { id: 7, name: "P.hD Approval", link: "/arts_images/pdf/Govt Orders/phd.pdf" },
  { id: 8, name: "Affiliation 2023-24", link: "/arts_images/pdf/Govt Orders/extension affiliation 2023-2024.pdf" },
  { id: 9, name: "Affiliation 2024-25", link: "/arts_images/pdf/Govt Orders/Affiliation_2024-2025.pdf" },
  { id: 10, name: "M.Com Affiliation", link: "/arts_images/pdf/Govt Orders/mcom.pdf" },
  { id: 11, name: "D.M.L.T", link: "/arts_images/pdf/Govt Orders/dmlt.pdf" },
  { id: 12, name: "UGC 2f and 12B", link: "/arts_images/pdf/Govt Orders/2f12b.pdf" },
  { id: 13, name: "MCA", isHeading: true },
  { id: 14, name: "GOVT. Order", link: "/arts_images/pdf/Govt Orders/mca.pdf" },
  { id: 15, name: "AICTE EOA - All Years", link: "/arts_images/pdf/Govt Orders/EOA_Report 23-24 MCA.pdf" },
  { id: 16, name: "Affiliation 2023-24", link: "/arts_images/pdf/Govt Orders/EOA_Report 23-24 MCA.pdf" },
  { id: 17, name: "Affiliation 2024-25", link: "/arts_images/pdf/Govt Orders/EOA REPORT 2024-2025 (MCA).pdf" },
  { id: 18, name: "Affiliation 2025-26", link: "/arts_images/pdf/Govt Orders/EOA Report 2025-2026-MCA.pdf" },
  { id: 19, name: "MBA", isHeading: true },
  { id: 20, name: "GOVT. Order", link: "/arts_images/pdf/Govt Orders/mba.pdf" },
  { id: 21, name: "AICTE EOA - All Years", link: "/arts_images/pdf/Govt Orders/EOA_Report 23-24 MBA.pdf" },
  { id: 22, name: "Affiliation 2023-24", link: "/arts_images/pdf/Govt Orders/EOA_Report 23-24 MBA.pdf" },
  { id: 23, name: "Affiliation 2024-25", link: "/arts_images/pdf/Govt Orders/EOA REPORT 2024-2025(MBA).pdf" },
  { id: 24, name: "Affiliation 2025-26", link: "/arts_images/pdf/Govt Orders/EOA Report 2025-2026-MBA.pdf" },
];

const ApprovalOrders = () => {
  let serialNumber = 1;

  return (
    <div className="w-full p-5 justify-self-center shadow-lg rounded-lg">
        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
              <h1 className="text-4xl font-bold text-center">Approval Orders </h1>
        </div>
      <div className="overflow-x-auto max-w-5xl mx-auto border-2 border-zinc-950">
        <Motion.table 
          className="w-full border-collapse bg-white shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-3">S.No</th>
              <th className="p-3">File</th>
              <th className="p-3">View</th>
            </tr>
          </thead>
          <tbody>
            {approvalOrders.map((order) => (
              order.isHeading ? (
                <tr key={order.id} className="bg-blue-900 font-bold text-white text-lg">
                  <td colSpan="3" className="p-3 text-center">{order.name}</td>
                </tr>
              ) : (
                <Motion.tr
                  key={order.id}
                  className="bg-gray-100 border-b hover:bg-violet-200 transition"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                >
                  <td className="p-3 text-center font-semibold">{serialNumber++}</td>
                  <td className="p-3 flex items-center gap-2 font-semibold">
                    <FaFilePdf className="text-red-600" /> {order.name}
                  </td>
                  <td className="p-3 text-center font-semibold">
                    <a href={`${BASE}${order.link}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      View
                    </a>
                  </td>
                </Motion.tr>
              )
            ))}
          </tbody>
        </Motion.table>
      </div>
    </div>
  );
};

export default ApprovalOrders;
