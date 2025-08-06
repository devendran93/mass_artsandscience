
// Amenities Card Component
const AmenitiesCard = ({ title, description, image }) => {
  return (
    <div className="relative group cursor-pointer overflow-hidden duration-500 w-full sm:w-64 md:w-72 lg:w-80 bg-[#0B2E33] text-gray-50 p-5 mb-6 rounded-lg shadow-lg">
      <div>
        {/* Background Image */}
        <div
          className="group-hover:scale-110 w-full h-60 bg-blue-400 duration-500 rounded-lg"
          style={{
            backgroundImage: `url(${image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Text Overlay */}
        <div className="absolute w-56 left-0 p-5 -bottom-16 duration-500 group-hover:-translate-y-12">
          <div className="absolute -z-10 left-0 w-64 h-28 opacity-50 duration-500 group-hover:bg-[#4F7C82] group-hover:opacity-75 rounded-lg" />
          
          <span className="text-xl font-bold">{title}</span>
          
          <p className="group-hover:opacity-100 w-56 duration-500 opacity-0 text-sm mt-2">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

// Amenities Component
const Amenities = () => {
  const amenitiesData = [
    {
      title: "Library",
      description: "A comfortable atmosphere for students to sit and concentrate.",
      image: "../mass_artsandscience2/arts_images/images/amenities/library.jpg",
    },
    {
      title: "Auditorium",
      description: "Our college provides hi-tech auditorium facilities.",
      image: "../mass_artsandscience2/arts_images/images/amenities/auditorium.jpg",
    },
    {
      title: "Transportation",
      description: "Reliable transport ensures students reach on time.",
      image: "../mass_artsandscience2/arts_images/images/amenities/bus.jpg",
    },
    {
      title: "Canteen",
      description: "A variety of hygienic food and snacks are available.",
      image: "../mass_artsandscience2/arts_images/images/amenities/canteen.jpg",
    },
  ];

  return (
    <div className="container m-auto px-4 py-4">
      {/* Heading Section */}
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">Amenities</h2>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-14">
        {amenitiesData.map((amenity, index) => (
          <AmenitiesCard
            key={index}
            title={amenity.title}
            description={amenity.description}
            image={amenity.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Amenities;
