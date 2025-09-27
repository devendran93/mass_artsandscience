import { useState } from "react";
import Masonry from "react-masonry-css";
import FsLightbox from "fslightbox-react";
import { motion as Motion } from "framer-motion";

// Example image and video arrays
const BASE = "/mass_artsandscience";

const images = [
  "/arts_images/gallery/images/1.jpg",
  "/arts_images/gallery/images/2.jpg",
  "/arts_images/gallery/images/3.jpg",
  "/arts_images/gallery/images/4.jpg",
  "/arts_images/gallery/images/5.jpg",
  "/arts_images/gallery/images/6.jpg",
  "/arts_images/gallery/images/7.jpg",
  "/arts_images/gallery/images/8.jpg",
  "/arts_images/gallery/images/9.jpg",
  "/arts_images/gallery/images/10.jpg",
  "/arts_images/gallery/images/11.jpg",
  "/arts_images/gallery/images/12.jpg",
  "/arts_images/gallery/images/13.jpg",
  "/arts_images/gallery/images/14.jpg",
  "/arts_images/gallery/images/15.jpg",
  "/arts_images/gallery/images/16.jpg",
  "/arts_images/gallery/images/17.jpg",
  "/arts_images/gallery/images/18.jpg",
  "/arts_images/gallery/images/19.jpg",
  "/arts_images/gallery/images/20.jpg",
  "/arts_images/gallery/images/21.jpg",
  "/arts_images/gallery/images/22.jpg",
  "/arts_images/gallery/images/23.jpg",
  "/arts_images/gallery/images/24.jpg",
  "/arts_images/gallery/images/25.jpg",
  "/arts_images/gallery/images/26.jpg",
  "/arts_images/gallery/images/27.jpg",
  "/arts_images/gallery/images/28.jpg",
  "/arts_images/gallery/images/29.jpeg",
  "/arts_images/gallery/images/30.jpeg",
  "/arts_images/gallery/images/31.jpg",
  "/arts_images/gallery/images/32.jpeg",
  "/arts_images/gallery/images/33.jpeg",
  "/arts_images/gallery/images/34.jpg",
  "/arts_images/gallery/images/35.jpg",
  "/arts_images/gallery/images/36.jpg",
  "/arts_images/gallery/images/37.jpg",
  "/arts_images/gallery/images/38.jpg",
  "/arts_images/gallery/images/39.jpg",
  "/arts_images/gallery/images/40.jpg",
  "/arts_images/gallery/images/41.jpg",
  "/arts_images/gallery/images/42.jpg",
];

const videos = [
  "/arts_images/gallery/videos/1.mp4",
  "/arts_images/gallery/videos/2.mp4",
  "/arts_images/gallery/videos/3.mp4",
  "/arts_images/gallery/videos/4.mp4",
  "/arts_images/gallery/videos/5.mp4",
  "/arts_images/gallery/videos/6.mp4",
  "/arts_images/gallery/videos/7.mp4",
  "/arts_images/gallery/videos/8.mp4",
  "/arts_images/gallery/videos/9.mp4",
  "/arts_images/gallery/videos/10.mp4",
  "/arts_images/gallery/videos/11.mp4",
  "/arts_images/gallery/videos/12.mp4",
];

const Gallery = () => {
  const [toggler, setToggler] = useState(false);
  const [slideIndex, setSlideIndex] = useState(1);
  const [selectedTab, setSelectedTab] = useState("images");

  const openLightbox = (index) => {
    setSlideIndex(index + 1);
    setToggler(!toggler);
  };

  const breakpointColumns = {
    default: 4,
    1100: 3,
    768: 2,
    500: 1,
  };

  const filteredContent = selectedTab === "images" ? images : videos;

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="max-w-screen mx-auto p-5 text-center"
    >
      {/* Title */}
      <Motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-gray-900 mb-6"
      >
        <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
              <h1 className="text-4xl font-bold text-center">Gallery </h1>
        </div>
      </Motion.h1>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setSelectedTab("images")}
          className={`px-6 py-2 mx-2 rounded-full font-medium transition ${
            selectedTab === "images"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Images
        </button>
        <button
          onClick={() => setSelectedTab("videos")}
          className={`px-6 py-2 mx-2 rounded-full font-medium transition ${
            selectedTab === "videos"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Videos
        </button>
      </div>

      {/* Masonry Grid */}
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex w-full space-x-4"
        columnClassName="masonry-column"
      >
        {filteredContent.map((media, index) => (
          <Motion.div
            key={index}
            className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer mb-4"
            onClick={() =>
              selectedTab === "images" ? openLightbox(index) : null
            }
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {selectedTab === "images" ? (
              <img
                src={`${BASE}${media}`}
                alt={`Gallery Image ${index + 1}`}
                className="w-full h-64 object-cover rounded-lg transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <video
                controls
                className="w-full h-64 rounded-lg"
                preload="video"
              >
                <source src={`${BASE}${media}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </Motion.div>
        ))}
      </Masonry>

      {/* Lightbox only for images */}
      {selectedTab === "images" && (
        <FsLightbox toggler={toggler} sources={images.map(img => `${BASE}${img}`)} slide={slideIndex} />
      )}
    </Motion.div>
  );
};

export default Gallery;
