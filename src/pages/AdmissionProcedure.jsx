
const AdmissionProcedure = () => {
  return (
    <main className="max-w-5xl mx-auto my-4 p-6 bg-white text-justify shadow-lg rounded-lg border-x-4 border-[#0B2E33]">
      <h1 className="text-4xl font-bold text-center text-[#0B2E33] mb-6">
        Admission Procedure
      </h1>

      {/* Admission Policy */}
      <section className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">Admission Policy</h2>
        <p>
          The application forms for all programmes shall be obtained from the college office, 
          either in person or by post, by paying the prescribed fee. Forms can also be downloaded 
          from the college website and submitted with a DD for the prescribed fee.
        </p>
      </section>

      {/* PG Programmes */}
      <section className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded">
        <h2 className="text-2xl font-semibold text-green-600 mb-2">PG Programmes</h2>
        <p>
          Submit the filled-in application form along with the required documents within 
          10 days after the UG result publication.
        </p>
      </section>

      {/* MBA & MCA */}
      <section className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
        <h2 className="text-2xl font-semibold text-yellow-600 mb-2">MBA & MCA Admission</h2>
        <p>
          Those who qualify in the <b>TANCET Exam</b> may appear for counseling and choose the institution:
        </p>
        <ul className="list-disc list-inside ml-4 mt-2">
          <li><b>Institution Code (MCA): 465</b></li>
          <li><b>Institution Code (MBA): 467</b></li>
        </ul>
      </section>

      {/* Reservation Policy */}
      <section className="mb-6 p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
        <h2 className="text-2xl font-semibold text-purple-600 mb-2">Reservation Policy</h2>
        <p>Reservation policy follows Tamilnadu government norms.</p>
      </section>

      {/* Eligibility */}
      <section className="mb-6 p-4 bg-pink-50 border-l-4 border-pink-500 rounded">
        <h2 className="text-2xl font-semibold text-pink-600 mb-2">Eligibility</h2>
        <ul className="list-disc list-inside ml-4">
          <li>Pass in Higher Secondary or equivalent.</li>
          <li>
            Maths & Science group students can join B.B.A., B.Com., and B.Com (CA).
          </li>
          <li>
            For B.Sc. (CS), B.C.A., and B.Sc. (S.D.), Mathematics is required at the higher secondary level.
          </li>
          <li>
            Biology is required for B.Sc. (Bio-Tech) and B.Sc. (Chemistry).
          </li>
          <li>Pass in UG Degree in the concerned discipline is preferred for PG admission.</li>
        </ul>
      </section>

      {/* Enclosures */}
      <section className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
        <h2 className="text-2xl font-semibold text-orange-600 mb-2">Enclosures</h2>
        <ul className="list-disc list-inside ml-4">
          <li>Transfer Certificate from the last institution.</li>
          <li>Community Certificate.</li>
          <li>XII Mark Sheet for UG admission.</li>
          <li>UG Mark Sheet for PG admission.</li>
          <li>3 Passport size photographs.</li>
          <li>Certificates showing extracurricular proficiency.</li>
        </ul>
      </section>

      {/* Fees and Submission Details */}
      <section className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
        <h2 className="text-2xl font-semibold text-red-600 mb-2">Application Fees & Submission</h2>
        <p>
          ➤ UG Degree: ₹30 (In person) / ₹45 (By post) <br />
          ➤ PG Degree: ₹50 (In person) / ₹65 (By post)
        </p>
        <p className="mt-2">
          Pay via DD in favour of: <br />
          <b>"MASS College of Arts & Science"</b> payable at Kumbakonam.
        </p>
        <p className="mt-2">
          <b>Completed Application Submission:</b> <br />
          The Principal<br />
          MASS College of Arts & Science<br />
          Chennai Salai, Kallapuliyur Village<br />
          Kumbakonam-612501
        </p>
      </section>
    </main>
  );
};

export default AdmissionProcedure;
