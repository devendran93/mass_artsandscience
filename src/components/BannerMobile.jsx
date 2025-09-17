
const BASE = "/mass_artsandscience"

export default function BannerMobile() {
  return (
    <div className="w-full flex flex-col items-center ">
      
      {/* ✅ Show this banner image only on mobile */}
      <img
        src={`${BASE}/arts_images/images/logo/logo1.jpg}`}
        alt="Mobile Banner"
        className="block md:hidden w-full h-auto rounded-lg"
      />
    </div>
  );
}
