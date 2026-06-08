import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience"

const SocialWelfare = () => {
  return (
    <div className="p-6 sm:p-8  bg-white text-justify">

      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Social Welfare</h1>
      </div>

      {/* NSS Section */}
      <Motion.div
        className="bg-white p-6 rounded-lg shadow-lg mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold mb-4 text-blue-800">National Service Scheme (NSS)</h2>
        <div className="mb-4">
          <img src={`${import.meta.env.BASE_URL}/images/images/nss.jpg`} alt="National Service Scheme" className="w-full h-auto rounded-lg shadow-md" />
        </div>
        <p className="text-md font-medium mb-4">
          Formed in 1969, the ultimate goal of the National Service Scheme is to foster national integration and social harmony. 
          Its motto 'Not Me, But You' is based on the idea that the welfare of the individual is directly related to the welfare of society.
          The symbol of the NSS, the giant Rath Wheel stands for continuity as well as change and symbolizes the continuous striving of the NSS for social change.
        </p>
        <p className="text-md font-medium mb-4">
          Through a wide range of service schemes, the NSS helps students to understand the community in which they work, 
          to identify its needs and problems, and to use their knowledge to find practical solutions to individual and community problems.
          The NSS creates in the students a sense of social and civic responsibility and fosters overall personality development and leadership qualities.
        </p>
        
        <h3 className="text-xl font-semibold mt-6 text-blue-800">The NSS unit of the college endeavors:</h3>
        <ul className="list-disc pl-6 text-md font-medium">
          <li>To create social awareness leading to effective action.</li>
          <li>To be actively and constructively involved in the needs and problems of the community and thus become agents of social change.</li>
          <li>To strengthen the spirit of service and sacrifice in the youth of the nation.</li>
          <li>To train students towards responsible leadership.</li>
          <li>To develop the personality of students through community service.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6 text-blue-800">Regular Activities:</h3>

        <ul className="list-disc pl-6 text-md font-medium">
          <li>These objectives are realized through various projects under the guidance and supervision of the NSS Officer and her team.</li>
          <li>The regular activities of the NSS include working in old age homes and orphanages and working with the visually challenged and the differently abled.</li>
          <li>NSS volunteers also work in slum areas for the education of children and youth and the empowerment of the poor, especially women.</li>
          <li>Besides a 7-day residential annual camp the NSS unit also organizes dental and/or eye camps, veterinary camps, blood donation camps and health camps..</li>
          <li>Students also do volunteer work in the Income Tax office and voice record books for the use of the visually challenged.</li>
          <li>They also participate in a variety of cultural programmes and competitions and frequently volunteer their services for college functions.</li>
        </ul>
      </Motion.div>

      {/* Red Ribbon Club Section */}
      <Motion.div
        className="bg-white p-6 rounded-lg shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold mb-4 text-red-600">Red Ribbon Club</h2>
        <div className="mb-4">
          <img src={`${import.meta.env.BASE_URL}/images/images/red.jpg`} alt="Red Ribbon Club" className="w-full h-auto rounded-lg shadow-md" />
        </div>
        <p className="text-md mb-4 font-medium">
           The red ribbon is a symbol for drunk driving prevention, drug prevention, and for the fight against AIDS. The Red Ribbon Foundation and Mothers Against Drunk Driving (MADD) are examples of organizations that utilize the red ribbon symbol. MADD is an organization founded in 1980 whose mission is to stop drunk driving, support the victims of this violent crime and prevent underage drinking. Red Ribbon International is an organization founded in 1993 whose main purpose is the education about prevention of the Human Immunodeficiency Virus or HIV, Acquired Immune Deficiency Syndrome Related Complex, ARC and AIDS.
        </p>
        <p className="text-md mb-4 font-medium">
          The Red Ribbon portal should be the first port of call for anyone seeking further information on HIV and AIDS. A Metropolitan Foundation project, it offers one of the most comprehensive information resources available on HIV disease. The information is practical and easy to understand and covers everything from how to protect yourself from getting HIV to how to live positively if you have already contracted the disease and where to get legal advice or counselling support.
        </p>
        <p className="text-md mb-4 font-medium">
        The Red Ribbon Club, functioning in our college, is a voluntary on-campus intervention programme for students. It is initiated and supported by the State AIDS Control Society and implemented through multi-sectoral collaboration, particularly, using the services of cadre officers of the State's National Service Scheme (NSS).
        </p>
        <p className="text-md mb-4 font-medium">
        The programme will address the knowledge, attitude and behavior of the youths in the interrelated areas of Voluntary Blood Donation, HIV & AIDS prevention, as demanded by their age, environment, and life style. The Red Ribbon Club will serve as a complementary and comprehensive prevention intervention to support and reinforce similar youth led initiatives. It will also prepare and promote youth peer educators within and outside the campuses.
        </p>

      </Motion.div>
    </div>
  );
};

export default SocialWelfare;
