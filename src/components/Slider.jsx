import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef } from "react";

// Image Slides
const slides = [
  "../mass_artsandscience2/arts_images/images/slider/bg1.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg2.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg3.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg4.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg5.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg6.jpg",
  "../mass_artsandscience2/arts_images/images/slider/bg7.jpg",
];

export default function Slider() {
  const swiperRef = useRef(null);

  return (
    <div className="w-full h-[23vh] sm:h-[40vh] md:h-[70vh] lg:h-[80vh] relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
        className="w-full h-full"
      >
        {slides.map((src, index) => (
          <SwiperSlide key={index} className="w-full h-full">
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
