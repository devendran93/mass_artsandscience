import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion as Motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

const newsData = [
  {
    id: 1,
    image: "../mass_artsandscience2/arts_images/flex/flex1.jpg",
    title: "முதலாம் ஆண்டு இளங்கலை மாணவர்கள் அறிமுக விழா",
    content: "சிறப்பு விருந்தினர் - சுவாமி வமூர்த்தினர் அவர்கள், ஸ்ரீ ராமகிருஷ்ணா மடம் தஞ்சாவூர்",
    fullContent: "முதலாம் ஆண்டு இளங்கலை மாணவர்கள் அறிமுக விழா, சிறப்பு விருந்தினர் - சுவாமி வமூர்த்தினர் அவர்கள், ஸ்ரீ ராமகிருஷ்ணா மடம் தஞ்சாவூர்"
  },
  {
    id: 2,
    image: "../mass_artsandscience2/arts_images/flex/flex2.jpg",
    title: "முதலாம் ஆண்டு முதுகலை மாணவர்கள் அறிமுக விழா",
    content: "சிறப்பு விருந்தினர் - சு. ராஜ்குமார் அவர்கள், கணித பட்டதாரி ஆசிரியர், ஊராட்சி ஒன்றிய நடுநிலைப்பள்ளி, சிவபுரம்.",
    fullContent: "முதலாம் ஆண்டு முதுகலை மாணவர்கள் அறிமுக விழா, சிறப்பு விருந்தினர் - சு. ராஜ்குமார் அவர்கள், கணித பட்டதாரி ஆசிரியர், ஊராட்சி ஒன்றிய நடுநிலைப்பள்ளி, சிவபுரம்."
  },
];

const News = () => {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
  
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsData.length);
    }, 2500);
  
    return () => clearInterval(interval);
  }, [currentNewsIndex, isHovered]);
  
  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 md:p-10 bg-[#0B2E33]">
      {/* Main News Section */}
      <div className="w-full md:w-2/3 h-full bg-white shadow-xl rounded-2xl overflow-hidden">
      <Swiper
        direction="vertical"
        slidesPerView={1}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination]}
        className="h-[28rem] sm:h-[30rem] px-4"
      >
          {newsData.map((news) => (
            <SwiperSlide key={news.id}>
            <Motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center p-4 sm:p-6 gap-4"
            >
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full md:h-64 object-contain"
              />
              <div className="text-[#0B2E33] max-w-xl">
                <h2 className="text-xl md:text-2xl font-bold mb-2 text-justify">{news.title}</h2>
                <p className="text-sm md:text-base text-justify">{news.content}</p>
                <button
                  className="bg-[#0B2E33] text-white px-4 py-2 mt-4 rounded-md shadow hover:bg-[#4F7C82] transition"
                  onClick={() => setSelectedNews(news)}
                >
                  Read More →
                </button>
              </div>
            </Motion.div>
          </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Latest News Section (Right) */}
{/* Latest News Section (Right) */}
      <Motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full md:w-1/3 bg-white shadow-xl rounded-2xl p-4 hidden sm:block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h2 className="text-center text-2xl font-bold mb-4 text-gray-800">Latest News</h2>
        <div className="h-80 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full">
            {newsData.map((news, index) => (
              <Motion.div
                key={index}
                initial={{ y: "100%", opacity: 0 }}
                animate={
                  currentNewsIndex === index
                    ? { y: "0%", opacity: 1 }
                    : { y: "-100%", opacity: 0 }
                }
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className={`absolute w-full text-center p-2 ${
                  currentNewsIndex === index ? "block" : "hidden"
                }`}
              >
                <h3 className="font-bold text-blue-700 mb-5">{news.title}</h3>
                <p className="text-sm text-gray-600 text-justify">{news.fullContent}</p>
              </Motion.div>
            ))}
          </div>
        </div>
      </Motion.div>

      {/* Modal */}
      {selectedNews && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed z-50 top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center"
        >
          <Motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="bg-white p-4 md:p-6 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-2 right-4 text-gray-500 text-2xl hover:text-gray-800"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold text-black mb-2">{selectedNews.title}</h2>
            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              className="w-full h-full object-cover rounded-lg mb-4"
            />
            <p className="text-gray-700 text-sm text-justify">{selectedNews.fullContent}</p>
            <div className="mt-4 text-right">
              <button
                onClick={() => setSelectedNews(null)}
                className="bg-blue-500 text-white px-4 py-2 rounded-md shadow hover:bg-blue-600 transition"
              >
                Close
              </button>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </div>
  );
};

export default News;
