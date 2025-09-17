import React, { useState } from "react";

const BASE = "/mass_artsandscience"

const Library = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className=" text-white max-w-7xl justify-self-center text-justify">
      <div className=" mx-auto bg-white text-gray-900 p-8">
        <h1 className="text-4xl font-bold text-center text-black-800 animate__animated animate__fadeIn">
          📚 MASS Library
        </h1>
        <p className="mt-4 font-semibold text-justify text-gray-700">
        A comfortable and spacious seating arrangement provides a complete academic atmosphere in each library where students can sit and concentrate. The catalogue of books helps students to identify their needs and quick reference. It is updated regularly as the new books are added. A Display Board has also been provided in the Library where students can view interesting articles and news-clippings directly.        
        </p>

        <h2 className="text-2xl font-semibold text-black-800 mt-6 mb-2">🎯 Objectives</h2>
        <p className= "font-medium text-gray-700">
        The main objective of the library is to provide documents, information and environment that can be helpful in imparting education, promoting research and development thereby leading to improved patient care.
        </p>
        <h2 className="text-2xl font-bold text-black-800 mt-6 mb-4">📸 Library Photos</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <img
            src={`${BASE}/arts_images/images/amenities/lib1.jpg`}
            alt="Library 1"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lib2.jpg`}
            alt="Library 2"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lib3.jpg`}
            alt="Library 3"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
          <img
            src={`${BASE}/arts_images/images/amenities/lib4.jpg`}
            alt="Library 4"
            className="w-full h-48 object-cover rounded-lg shadow-lg"
          />
        </div>

        <h2 className="text-2xl font-bold text-black-800 mt-6 mb-2">🕒 Library Hours</h2>
        <p className="text-gray-700 font-medium">Monday - Saturday: <strong>9:00 AM - 5:00 PM</strong></p>
        <p className="text-gray-700 font-medium">Closed on Sundays & Public Holidays</p>

        <h2 className="text-2xl font-bold text-black-800 mt-6 mb-2">📌 Admission Rules</h2>
        <ul className="list-disc list-inside font-medium text-gray-700">
          <li>All staffs and students are members of the library.</li>
          <li>Personal belongings like files, folders, bags, jerkins, umbrella, issued books etc are not allowed inside the library.</li>
          <li>Students/staffs should sign in the Gate Register while entering into the library.</li>
          <li>Complete silence is to be observed inside the library.</li>
          <li>All members of the library are entitled to produce their ID card when the library staffs demand for checking. Books will be issued only on production of ID card.</li>
          <li>Damage and misuse of Library materials and equipments is not allowed.</li>
          <li>Library is functioning under Open Access System.</li>
          <li>The arrangement of chairs and other furniture in the reading area should not disturb.</li>
          <li>Non- Adherence to any of the rules or any other malpractices by any member shall involve withdrawal of library facilities in accordance with the instructions of the Principal.</li>
          <li>Transfer certificate will be issued only after the production of No Due Certificate from the Librarian.</li>
          {/* Add more list items here */}
        </ul>

        <h2 className="text-2xl font-bold text-black-800 mt-6 mb-2">📚 Departmental Libraries</h2>
        <p className="text-gray-700 text-justify font-medium">
        Every department can borrow few books for ready reference. Only those books, which have more than one copy, can be issued to the department against the signature of the departmental head. If single copy, will be kept in reference section only. All the departmental books would be available in the department for ready reference. A proper record will have to be kept by the department for these books and department will be responsible for them.
        </p>

        <h2 className="text-2xl font-bold text-black-800 mt-6 mb-2">🔴 Book Issues & Returns</h2>
        <ul className="list-disc list-inside text-gray-700 font-medium">
          <li>While borrowing the book, the member must make sure that the book is in good condition and the page numbers are intact.</li>
          <li>The staff/students are entitled to return the books as and when they are called by the librarian.</li>
          <li>If a book is not returned when due, another book will not be issued.</li>
          <li>The books borrowed from the library are to be returned within 15 days or on or before the due date specified on the due date slip pasted in the front page of the books. If the book is retained beyond the due date, a time of 1 rupee per day will be collected.</li>
          <li>If a book is lost by the borrower, it should be immediately informed to Librarian in writing and the same should be traced and replaced within 15 days from the due date.</li>
          <li>If the borrower is not able to replace the book for the book lost within two weeks, they have to pay the cost of the book in five times. If a book is replaced, current edition of the book with bill will only be accepted.</li>
          <li>Reference books will not be issued.</li>
          <li>Non-book materials like CD and Floppy are also issued on Overnight issue.</li>
          <li>The borrower shall be responsible for any loss caused to the library documents borrowed.</li>
          <li>Borrowers ticket (Library Card) is not transferable strictly to the students and staffs.</li>
          <li>If a borrower ticket is lost by the borrower, the students should be immediately informed in writing and the same should be traced. After that duplicate borrower ticket will be issued against charged.</li>
          {/* Add more list items here */}
        </ul>

        <h2 className="text-2xl font-bold text-black-800 mt-6">📊 Books Details</h2>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left border-collapse border border-gray-300 shadow-lg">
            <thead>
              <tr className="bg-sky-800 text-white">
                <th className="p-3 border border-gray-300">Category</th>
                <th className="p-3 border border-gray-300">Total Count</th>
              </tr>
            </thead>
            <tbody>
              {[
                { title: "Total Books", count: "8,904", isBold: true },
                { title: "Arts & Science", count: "5,908" },
                { title: "MCA", count: "1,178" },
                { title: "MBA", count: "2,501" },
                { title: "CD and DVD", count: "120" },
                { title: "Total Projects", count: "707" },
                { title: "UG Projects", count: "188" },
                { title: "PG Projects", count: "174" },
                { title: "Periodicals", count: "36" }
              ].map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}>
                  <td className={`p-3 border border-gray-300 ${item.isBold ? "font-bold text-lg text-black-600" : ""}`}>
                    {item.title}
                  </td>
                  <td className={`p-3 border border-gray-300 ${item.isBold ? "font-bold text-lg text-black-600" : ""}`}>
                    {item.count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        {/* E-Library Button with animation */}
        <div className="text-center mt-8">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-blue-700 transition ease-in-out transform hover:scale-105 duration-300"
            onClick={() => setShowModal(true)}
          >
            📖 Open E-Library Resources
          </button>
        </div>
      </div>

      {/* E-Library Modal with fade-in animation */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 animate__animated animate__fadeIn">
          <div className="bg-white p-6 rounded-lg w-3/4 md:w-1/2 shadow-xl relative">
            <button
              className="absolute top-2 right-3 text-gray-700 hover:text-black text-2xl"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>

            <h2 className="text-2xl font-semibold text-center text-blue-600">📚 E-Library Resources</h2>

            <h3 className="text-xl font-semibold text-sky-950 mt-4 mb-2">📜 E-Journals</h3>
            <ul className="list-disc list-inside text-gray-700">
              
              <li><a href="https://doaj.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">E-Journals</a></li>
              <li><a href="https://link.springer.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Springer</a></li>
              <li><a href="https://www.sciencedirect.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Science Direct</a></li>
              <li><a href="https://nsl.niscpr.res.in/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">National Science Library</a></li>
              <li><a href="https://www.ias.ac.in/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Indian Academy of Sciences</a></li>
              <li><a href="https://ejournal.org.in/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">E-Journals</a></li>
              <li><a href="https://spellcheckplus.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Spell Checking</a></li>
              <li><a href="https://www.slideshare.net/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Slide Share</a></li>
              <li><a href="https://conferencealerts.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Conference Alerts</a></li>

              {/* More links here */}
            </ul>

            <h3 className="text-xl font-semibold text-sky-950 mt-4 mb-2">📖 E-Books</h3>
            <ul className="list-disc list-inside text-gray-700">
              <li><a href="https://www.gutenberg.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Gutenberg</a></li>
              <li><a href="https://www.ncbiotech.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Biotech Teacher Resources</a></li>
              {/* More links here */}
            </ul>

            <h3 className="text-xl font-semibold text-sky-950 mt-4 mb-2">📜 CourseWare</h3>
            <ul className="list-disc list-inside text-gray-700">
              <li><a href="https://www.oeglobal.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Open Educational Courses</a></li>
              <li><a href="https://ocw.mit.edu/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">MIT Open CourseWare</a></li>
              <li><a href="https://www.openculture.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">1000 Free Online Courses</a></li>
              <li><a href="https://www.wikipedia.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Wikipedia</a></li>
              <li><a href="https://link.springer.com/books/a/1" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Springer E-Books</a></li>
              <li><a href="https://archive.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Internet Archives</a></li>
              <li><a href="https://www.literature.org/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Literature E-Books</a></li>
              <li><a href="https://www.e-booksdirectory.com/" className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">Computer Science</a></li>
              {/* More links here */}
            </ul>

          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
