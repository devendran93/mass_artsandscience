import { section } from "framer-motion/client";
import React, { useEffect, useState } from "react";

const Faculty = () => {
  const [facultyData, setFacultyData] = useState([]);
  const [nonTeaching, setNonTeaching] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Google Sheet Data
  useEffect(() => {
    const loadFacultyData = async () => {
      try {
        const response = await fetch("https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/Staff_Details");
        const data = await response.json();
        setFacultyData(data);
      } catch (error) {
        console.error("Error fetching faculty sheet:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFacultyData();
  }, []);

  useEffect( () => {
    const loadNonTeachingData = async () => {
      try{
        const response = await fetch("https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/Non_Teaching_Staff");
        const data = await response.json();
        setNonTeaching(data);
      } catch (error) {
        console.error("Error fetching faculty sheet:", error);
      } finally {
        setLoading(false);
      }
    };
    loadNonTeachingData();
  }, []);

  return (
    <section className="max-w-7xl mx-auto bg-gray-100 text-center p-6">
      {/* Teaching Staff */}
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-blue-800 mb-4">
          Teaching Staff
        </h1>

        {loading ? (
          <p className="text-center text-lg text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-x-auto bg-white  border">
            <table className="min-w-full text-md font-medium text-left border-collapse border border-black">
              <thead className="bg-blue-100 border border-black text-lg text-gray-700">
                <tr>
                  <th className="border border-black px-3 py-2">S.No</th>
                  <th className="border border-black px-3 py-2">Image</th>
                  <th className="border border-black px-3 py-2">Name</th>
                  <th className="border border-black px-3 py-2">Qualification</th>
                  <th className="border border-black px-3 py-2">Designation</th>
                  <th className="border border-black px-3 py-2">Department</th>
                </tr>
              </thead>

              <tbody>
                {facultyData.map((member, index) => {
                  const imagePath = `/mass_artsandscience/arts_images/staff/${member.IMAGE}`;

                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="border border-black px-3 py-2 text-center">{index + 1}</td>

                      <td className="border border-black px-3 py-2 text-center">
                        <img
                          src={imagePath}
                          alt={member.NAME}
                          onError={(e) =>
                            (e.target.src =
                              "/mass_artsandscience/arts_images/staff/default.jpg")
                          }
                          className="w-20 h-45 object-cover"
                        />
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.NAME}
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.QUALIFICATION}
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.DESIGNATION}
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.DEPARTMENT}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Non Teaching Staff */}
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-blue-800 mb-4">
          Non Teaching Staff
        </h1>

        {loading ? (
          <p className="text-center text-lg text-gray-500">Loading...</p>
        ) : (
          <div className="overflow-x-auto bg-white  border">
            <table className="min-w-full text-center text-md font-medium border-collapse border border-black">
              <thead className="bg-blue-100 border border-black text-lg text-gray-700">
                <tr>
                  <th className="border border-black px-3 py-2">S.No</th>
                  <th className="border border-black px-3 py-2">Image</th>
                  <th className="border border-black px-3 py-2">Name</th>
                  <th className="border border-black px-3 py-2">Qualification</th>
                  <th className="border border-black px-3 py-2">Designation</th>
                </tr>
              </thead>

              <tbody>
                {nonTeaching.map((member, index) => {
                  const imagePath = `/mass_artsandscience/arts_images/staff/${member.IMAGE}`;

                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="border border-black px-3 py-2 text-center">{index + 1}</td>

                      <td className="border border-black px-3 py-2 text-center">
                        <img
                          src={imagePath}
                          alt={member.NAME}
                          onError={(e) =>
                            (e.target.src =
                              "/mass_artsandscience/arts_images/staff/default.jpg")
                          }
                          className="w-20 mx-auto h-45 object-cover"
                        />
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.NAME}
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.QUALIFICATION}
                      </td>

                      <td className="border border-black px-3 py-2">
                        {member.DESIGNATION}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </section>
  );
};

export default Faculty;