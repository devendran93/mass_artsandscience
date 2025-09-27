import React from "react";

const BASE = "/mass_artsandscience";

const Scholarship = () => {
  // Function to handle form download
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = `${BASE}arts_images/pdf/scholarship.pdf`; // Path to the scholarship form
    link.download = "Scholarship_Application_Form.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen md:p-6">

      <div className="max-w-4xl mx-auto p-8 bg-white md:rounded-3xl shadow-xl border-2 border-green-900">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Scholarship</h1>
      </div>


        {/* Scholarship Information Section */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg shadow-md mb-6 text-justify">
          <p className="text-lg text-gray-700 mb-4">
            The College makes it possible for deserving students to avail of
            different scholarships. On a merit-cum-need basis, students may apply
            for <strong>Management, Private, and Government scholarships</strong>.
            Fee concessions are given to deserving students.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            A number of scholarships and concessions are awarded annually to
            deserving students based on the results of the latest examinations.
            They are tenable for the period of the entire course on condition
            that the holders continue to study in the college till the end of
            their course and that their <strong>character, conduct, and attendance</strong> continue to be satisfactory.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Help from the <strong>Student's Aid Fund and Orphans Aid</strong> is
            available to deserving students of all communities. Applications must
            be submitted <strong>before the end of the first semester</strong>. 
            Government and College Scholarships will be given to deserving students. 
            Applications for the <strong>Government scholarship</strong> should be 
            submitted on or before July 15 or within <strong>15 days of admission</strong>.
          </p>

          {/* Download Form Button */}
          <div className="text-center">
            <button
              onClick={handleDownload}
              className="mt-4 px-8 py-4 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 transition-transform transform hover:scale-105"
            >
              📥 Download Scholarship Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scholarship;
