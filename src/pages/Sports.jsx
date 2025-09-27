import { motion as Motion } from "framer-motion";

const BASE = "/mass_artsandscience";

const sportsData = [
  { name: "Cricket", img: `/arts_images/images/sports/cricket.jpeg` },
  { name: "Football", img: `/arts_images/images/sports/football.jpg` },
  { name: "Volleyball", img: `/arts_images/images/sports/volleyball.jpg` },
  { name: "Kabaddi", img: `/arts_images/images/sports/kabaddi.jpg` },
  { name: "Badminton", img: `/arts_images/images/sports/badminton.jpg` },
  { name: "Chess", img: `/arts_images/images/sports/chess.jpg` },
];

const Sports = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-3xl">

      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
            <h1 className="text-4xl font-bold text-center">Sports & Games</h1>
      </div>

        {/* Description Text */}
        <p className="font-semibold text-gray-700 mb-6 leading-relaxed">
          Participation in games and sports invariably ensures good health, fitness, and freedom from ailments. Physical fitness is essential for proficiency in studies. Sports provide an easy method to stay fit and healthy, and they teach valuable life lessons such as teamwork and perseverance. The College offers excellent facilities for various sports.
        </p>

        {/* Sports Grid with Animations */}
        <Motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.3 },
            },
          }}
        >
          {sportsData.map((sport, index) => (
            <Motion.div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden text-center transform transition-all hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <img src={`${BASE}${sport.img}`} alt={sport.name} className="w-full h-40 object-cover transform transition-all hover:scale-110" />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800">{sport.name}</h3>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Additional Information Text */}
        <p className="text-xl text-gray-700 mt-3 mb-6 leading-relaxed">
          All students are members of the Athletic Association, managed by a Sports Committee. Intramural sports and tournaments are conducted every year, and the best athletes represent the college teams. The Physical Director acts as the secretary of the association.
        </p>
      </div>
    </div>
  );
};

export default Sports;
