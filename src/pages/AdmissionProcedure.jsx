import { FileText, GraduationCap, BookOpen, CheckCircle, FolderOpen, Receipt } from "lucide-react";

const AdmissionProcedure = () => {
  const sections = [
    {
      id: "policy",
      title: "Admission Policy",
      icon: <FileText className="w-6 h-6" />,
      content: (
        <p>
          The application forms for all programmes shall be obtained from the college office, either in person or by post, by paying the prescribed fee. Forms can also be downloaded from the college website and submitted with a DD for the prescribed fee.
        </p>
      ),
    },
    {
      id: "pg",
      title: "PG Programmes",
      icon: <GraduationCap className="w-6 h-6" />,
      content: (
        <p>
          Submit the filled-in application form with required documents within
          10 days after UG result publication.
        </p>
      ),
    },
    {
      id: "mba",
      title: "MBA & MCA Admission",
      icon: <BookOpen className="w-6 h-6" />,
      content: (
        <>
          <p>
            Candidates who qualify in <b>TANCET Exam</b> may appear for counselling
            and choose the institution:
          </p>
          <ul className="list-disc list-inside mt-2">
            <li><b>Institution Code - MCA Code: 465</b></li>
            <li><b>Institution Code - MBA Code: 467</b></li>
          </ul>
        </>
      ),
    },
    {
      id: "reservation",
      title: "Reservation Policy",
      icon: <CheckCircle className="w-6 h-6" />,
      content: <p>Reservation follows Tamil Nadu government norms.</p>,
    },
    {
      id: "eligibility",
      title: "Eligibility",
      icon: <CheckCircle className="w-6 h-6" />,
      content: (
        <ul className="list-disc list-inside">
          <li>The Student should have passed the Higher Secondary Examination or equivalent recognized by the University.</li>
          <li>Maths & Science group students may join B.A., (Eng), B.A., Defence Strategic Studies, B.B.A.,</li>
          <li>Commerce & Accountancy group students may join B.Com., B.Com., (CA)</li>
          <li>For Joining B.Sc., (CS), B.C.A., B.Sc (S.D)., B.Sc., (IT), B.Sc., (Mathematics) B.Sc., (Physics), B.Sc., (Al & ML), B.Sc., (Cyber Security), B.Sc., (Data Science) Student should have studied mathematics at higher secondary level.</li>
          <li>For Joining B.Sc., (Bio Tech), B.Sc., (Chemistry), B.Sc., (Micro Biology), student have studies Biology at higher secondary level.</li>
          <li>Pass in UG Degree in the concerned discipline is required for admission to PG Degree.</li>
        </ul>
      ),
    },
    {
      id: "enclosures",
      title: "Enclosures",
      icon: <FolderOpen className="w-6 h-6" />,
      content: (
        <ul className="list-disc list-inside">
          <li>Transfer Certificate - (Original)</li>
          <li>XII Mark Sheet (UG admission) - (Original)</li>
          <li>UG Mark Sheet / Provisional Certificate / Degree Certificate (PG admission)  - (Original)</li>
          <li>Community Certificate - (Xerox) </li>
          <li>Aadhaar Card - (Xerox)</li>
          <li>3 Passport size photos</li>
          <li>Certificates of extra-curricular proficiency</li>
        </ul>
      ),
    },
    {
      id: "fees",
      title: "Application Fees & Submission",
      icon: <Receipt className="w-6 h-6" />,
      content: (
        <>
          <p>➤ UG Degree: ₹50 <br /> ➤ PG Degree: ₹100</p>
          <p className="mt-2">
            Pay via DD in favour of <b>"MASS College of Arts & Science"</b>,
            payable at Kumbakonam.
          </p>
          <p className="mt-2">
            <b>Submit to:</b> <br />
            The Principal <br />
            MASS College of Arts & Science <br />
            Chennai Salai, Kallapuliyur Village <br />
            Kumbakonam – 612501
          </p>
        </>
      ),
    },
  ];

  return (
    <main className="max-w-5xl mx-auto my-8 px-6">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Admission Procedure</h1>
      </div>

      {/* Step Cards */}
      <div className="grid gap-10 text-justify">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="relative bg-white shadow-md rounded-lg p-6 border border-gray-900 hover:shadow-lg transition"
          >

            {/* Title + Icon */}
            <h2 className="text-2xl font-semibold text-[#640D5F] mb-3 flex items-center gap-2">
              {section.icon}
              {section.title}
            </h2>

            {/* Content */}
            <div className="text-gray-900">{section.content}</div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default AdmissionProcedure;
