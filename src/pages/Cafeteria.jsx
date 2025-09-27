const BASE = "/mass_artsandscience";

const Cafeteria = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">Cafeteria</h1>
      </div>

      <div className="bg-white p-6 flex flex-col md:flex-row items-center">
        
        {/* Image Section */}
        <div className="md:w-1/2">
          <img 
            src={`${BASE}/arts_images/images/amenities/canteen.jpg`}
            alt="Cafeteria" 
            className="w-full"
          />
        </div>

        {/* Text Section */}
        <div className="md:w-1/2 md:pl-6 md:text-left">
          <h2 className="text-3xl font-bold text-center text-black mb-4 mt-2">☕ Cafeteria Facilities</h2>
          <ul className="text-gray-700 font-medium space-y-2 list-disc list-inside">
            <li>
                A variety of hygienic food & snack items which includes Cakes, Fresh Juices, Meals, Variety Rice, Ice Creams, etc. are served at a nominal rate.            
            </li>
            <li>
                It is mainly used by the students and staff.
            </li>
            <li>
                Separate common Tables for boys and girls and staff are available.            
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Cafeteria;
