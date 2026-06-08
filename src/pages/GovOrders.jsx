import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

const API_URL =
  "https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/orders";

const ApprovalOrders = () => {
  const [approvalOrders, setApprovalOrders] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          ...item,
          isHeading:
            item.isHeading === "TRUE" ||
            item.isHeading === "true",
        }));

        setApprovalOrders(formatted);
      })
      .catch((err) => console.error(err));
  }, []);

  let serialNumber = 1;

  return (
    <div className="w-full p-5 justify-self-center shadow-lg rounded-lg">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">
          Approval Orders
        </h1>
      </div>

      <div className="overflow-x-auto max-w-5xl mx-auto border-2 border-zinc-950">
        <Motion.table
          className="w-full border-collapse bg-white shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <thead>
            <tr className="bg-blue-900 text-white">
              <th className="p-3">S.No</th>
              <th className="p-3">File</th>
              <th className="p-3">View</th>
            </tr>
          </thead>

          <tbody>
            {approvalOrders.map((order, index) =>
              order.isHeading ? (
                <tr
                  key={index}
                  className="bg-blue-900 text-white font-bold text-lg"
                >
                  <td colSpan="3" className="p-3 text-center">
                    {order.name}
                  </td>
                </tr>
              ) : (
                <Motion.tr
                  key={index}
                  className="bg-gray-100 border-b hover:bg-violet-200 transition"
                  whileHover={{ scale: 1.02 }}
                >
                  <td className="p-3 text-center font-semibold">
                    {serialNumber++}
                  </td>

                  <td className="p-3 flex items-center gap-2 font-semibold">
                    <FaFilePdf className="text-red-600" />
                    {order.name}
                  </td>

                  <td className="p-3 text-center">
                    <a
                      href={`${import.meta.env.BASE_URL}/pdf/Govt Orders/${order.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </a>
                  </td>
                </Motion.tr>
              )
            )}
          </tbody>
        </Motion.table>
      </div>
    </div>
  );
};

export default ApprovalOrders;