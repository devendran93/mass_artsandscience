import React, { useState } from "react";

const BASE = "/mass_artsandscience";

const Library = () => {
  const [showModal, setShowModal] = useState(false);

  const librarySections = [
    {
      title: "Objectives",
      content:
        "The main objective of the library is to provide documents, information and environment that can be helpful in imparting education, promoting research and development thereby leading to improved patient care.",
    },
    {
      title: "Library Hours",
      content: (
        <>
          <p>Monday - Saturday: <strong>9:00 AM - 4:00 PM</strong></p>
          <p>Closed on Sundays & Public Holidays</p>
        </>
      ),
    },
    {
      title: "Admission Rules",
      content: (
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>All staffs and students are members of the library.</li>
          <li>Personal belongings like files, folders, bags, jerkins, umbrella, issued books etc are not allowed inside the library.</li>
          <li>Students/staffs should sign in the Gate Register while entering into the library.</li>
          <li>Complete silence is to be observed inside the library.</li>
          <li>All members must produce ID card when requested. Books will be issued only on ID card production.</li>
          <li>Damage and misuse of Library materials and equipments is not allowed.</li>
          <li>Library operates under Open Access System.</li>
          <li>Arrangement of chairs and furniture should not disturb others.</li>
          <li>Non-Adherence to rules may lead to withdrawal of library facilities as per Principal's instructions.</li>
          <li>Transfer certificate issued only after No Due Certificate from Librarian.</li>
        </ul>
      ),
    },
    {
      title: "Department Library",
      content:
        "Every department can borrow few books for ready reference. Only books with more than one copy can be issued against signature of the departmental head. Single-copy books remain in reference section. Proper record must be maintained by departments.",
    },
    {
      title: "Book Issues & Returns",
      content: (
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Check book condition and page numbers while borrowing.</li>
          <li>Books must be returned as called by Librarian.</li>
          <li>If overdue, new book will not be issued.</li>
          <li>Return within 15 days. Late fee: ₹1 per day.</li>
          <li>Lost books must be reported in writing and replaced within 15 days or pay 5x cost.</li>
          <li>Reference books not issued. CDs and Floppies issued overnight.</li>
          <li>Borrower's ticket is non-transferable.</li>
          <li>Lost tickets must be reported; duplicate issued with charges.</li>
        </ul>
      ),
    },
  ];

  const bookStats = [
    { category: "Total Books", count: "12,770", bold: true },
    { category: "Arts & Science", count: "7,222" },
    { category: "MCA", count: "2,010" },
    { category: "MBA", count: "3,538" },
    { category: "Total Projects", count: "707" },
    { category: "UG Projects", count: "277" },
    { category: "PG Projects", count: "430" },
    { category: "Periodicals JLS/MAG", count: "41" },
  ];

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header */}
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Library</h1>
      </div>

        {/* Introduction */}
        <p className="mb-6 text-justify text-gray-700 font-medium">
          A comfortable and spacious seating arrangement provides a complete academic atmosphere in each library where students can sit and concentrate. The catalogue of books helps students to identify their needs and quick reference. It is updated regularly as new books are added. A Display Board is also provided for interesting articles and news-clippings.
        </p>

        {/* Library Photos */}
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">📸 Library Photos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <img
              key={i}
              src={`${BASE}/arts_images/images/amenities/lib${i}.jpg`}
              alt={`Library ${i}`}
              className="w-full h-48 object-cover rounded-lg shadow-md"
            />
          ))}
        </div>

        {/* Library Sections */}
        <div className="space-y-8">
          {librarySections.map((section, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h2 className="text-2xl font-semibold mb-3 text-fuchsia-800">{section.title}</h2>
              <div className="text-gray-700">{section.content}</div>
            </div>
          ))}
        </div>

        {/* Books Details Table */}
        <h2 className="text-2xl font-semibold mt-10 mb-4 text-gray-900">📊 Books Details</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 shadow-sm">
            <thead>
              <tr className="bg-red-800 text-white">
                <th className="p-3 border border-gray-300">Category</th>
                <th className="p-3 border border-gray-300">Total Count</th>
              </tr>
            </thead>
            <tbody>
              {bookStats.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                  <td className={`p-3 border ${item.bold ? "font-bold text-lg" : ""}`}>{item.category}</td>
                  <td className={`p-3 border ${item.bold ? "font-bold text-lg" : ""}`}>{item.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* E-Library Button */}
        <div className="text-center mt-8">
          <button
            className="bg-red-800 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-red-700 transition transform hover:scale-105 duration-300"
            onClick={() => setShowModal(true)}
          >
            📖 Open E-Library Resources
          </button>
        </div>
      </div>

      {/* E-Library Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 animate__animated animate__fadeIn">
          <div className="bg-white p-6 rounded-lg w-11/12 md:w-3/5 shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 right-3 text-gray-700 hover:text-black text-2xl"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <h2 className="text-2xl font-semibold text-center text-red-800 mb-4">📚 E-Library Resources</h2>

            {/* E-Journals */}
            <div className="mb-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">📜 E-Journals</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li><a href="https://doaj.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">E-Journals</a></li>
                <li><a href="https://link.springer.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Springer</a></li>
                <li><a href="https://www.sciencedirect.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Science Direct</a></li>
                <li><a href="https://nsl.niscpr.res.in/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">National Science Library</a></li>
                <li><a href="https://www.ias.ac.in/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Indian Academy of Sciences</a></li>
              </ul>
            </div>

            {/* E-Books */}
            <div className="mb-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">📖 E-Books</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li><a href="https://www.gutenberg.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Gutenberg</a></li>
                <li><a href="https://www.ncbiotech.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Biotech Teacher Resources</a></li>
              </ul>
            </div>

            {/* CourseWare */}
            <div className="mb-2">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">📜 CourseWare</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li><a href="https://www.oeglobal.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Open Educational Courses</a></li>
                <li><a href="https://ocw.mit.edu/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">MIT Open CourseWare</a></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
