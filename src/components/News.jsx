import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion as Motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";

const BASEURL = import.meta.env.BASE_URL;

const News = () => {
  const [newsData, setNewsData] = useState([]);
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    fetch(
      "https://opensheet.elk.sh/1BXrSqKaHetqjaFRjNOOSM8-zWomNcNMl6A1RywWeYw8/events"
    )
      .then((res) => res.json())
      .then((data) => {
        const formattedNews = [...data]
          .reverse()
          .slice(0, 10)
          .map((item, index) => ({
            id: `${item.id}-${index}`,
            title: item.name || "",
            content:
              item.description?.length > 180
                ? item.description.substring(0, 180) + "..."
                : item.description || "",
            fullContent: item.description || "",
            image: item.images
              ? `${BASEURL}/images/events/${
                  item.images.split(",")[0].trim()
                }`
              : `${BASEURL}/images/no-image.jpg`,
            date: item.date || "",
            venue: item.venue || "",
            department: item.department || "",
          }));

        setNewsData(formattedNews);
      })
      .catch((err) => {
        console.error("Error loading news:", err);
      });
  }, []);

  useEffect(() => {
    if (isHovered || newsData.length === 0) return;

    const interval = setInterval(() => {
      setCurrentNewsIndex(
        (prev) => (prev + 1) % newsData.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered, newsData]);

  return (
    <section className="bg-[#0B2E33] py-6 md:py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Main News Slider */}
          <div className="w-full xl:w-2/3 bg-white rounded-2xl shadow-xl overflow-hidden">
            <Swiper
              direction="vertical"
              slidesPerView={1}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="h-[560px] md:h-[620px]"
            >
              {newsData.map((news) => (
                <SwiperSlide key={news.id}>
                  <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="h-full flex flex-col p-4 md:p-6"
                  >
                    {/* Image */}
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-56 sm:h-64 md:h-72 object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 mt-4">
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-[#0B2E33] mb-2">
                        {news.title}
                      </h2>

                      <div className="text-xs md:text-sm text-gray-500 mb-3">
                        {news.date}
                      </div>

                      <p className="text-sm md:text-base text-gray-700 text-justify">
                        {news.content}
                      </p>

                      <div className="mt-auto pt-4">
                        <button
                          onClick={() => setSelectedNews(news)}
                          className="bg-[#0B2E33] text-white px-5 py-2 rounded-lg hover:bg-[#4F7C82] transition-all duration-300"
                        >
                          Read More →
                        </button>
                      </div>
                    </div>
                  </Motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Latest News Panel */}
          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full xl:w-1/3 bg-white rounded-2xl shadow-xl p-5"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <h2 className="text-2xl font-bold text-center mb-5 text-gray-800">
              Latest News
            </h2>

            <div className="relative h-[350px] overflow-hidden">
              {newsData.map((news, index) => (
                <Motion.div
                  key={`${news.id}-${index}`}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={
                    currentNewsIndex === index
                      ? { y: "0%", opacity: 1 }
                      : { y: "-100%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                  className={`absolute top-0 left-0 w-full ${
                    currentNewsIndex === index
                      ? "block"
                      : "hidden"
                  }`}
                >
                  <h3 className="font-bold text-blue-700 mb-4">
                    {news.title}
                  </h3>

                  <p className="text-sm text-gray-600 text-justify">
                    {news.fullContent.length > 280
                      ? news.fullContent.substring(0, 280) + "..."
                      : news.fullContent}
                  </p>
                </Motion.div>
              ))}
            </div>
          </Motion.div>
        </div>
      </div>

      {/* Modal */}
      {selectedNews && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <Motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
          >
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-3 right-4 text-3xl text-gray-600 hover:text-red-600 z-50"
            >
              ×
            </button>

            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              className="w-full h-[250px] md:h-[450px] object-cover"
            />

            <div className="p-5 md:p-6">
              <h2 className="text-2xl md:text-3xl font-bold text-[#0B2E33] mb-2">
                {selectedNews.title}
              </h2>

              <p className="text-sm text-gray-500 mb-1">
                {selectedNews.date}
              </p>

              <p className="text-sm text-gray-500 mb-4">
                {selectedNews.venue}
              </p>

              <p className="text-gray-700 leading-7 whitespace-pre-line text-justify">
                {selectedNews.fullContent}
              </p>

              <div className="mt-6 text-right">
                <button
                  onClick={() => setSelectedNews(null)}
                  className="bg-[#0B2E33] text-white px-5 py-2 rounded-lg hover:bg-[#4F7C82]"
                >
                  Close
                </button>
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </section>
  );
};

export default News;