import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";

const certificates = [
  { id: 1, src: "/images/cert1.jpg", alt: "Certificate 1" },
  { id: 2, src: "/images/cert2.jpg", alt: "Certificate 2" },
  { id: 3, src: "/images/cert3.jpg", alt: "Certificate 3" },
];

const Journals = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? certificates.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === certificates.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 py-12 px-6">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-10">Our Journal</h1>

      {/* Carousel Section */}
      <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-2xl shadow-lg">
        <motion.img
          key={certificates[current].id}
          src={certificates[current].src}
          alt={certificates[current].alt}
          className="w-full h-80 object-contain bg-white"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        />

        {/* Controls */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-4 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-4 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Journal Explanation */}
      <div className="mt-12 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-4">About the Journal</h2>
        <p className="text-gray-700 leading-relaxed">
          Our journal publishes high-quality research papers, articles, and
          conference proceedings. It serves as a platform for students and
          faculty to showcase their innovative work in science, technology,
          arts, and education. The certificates displayed above represent our
          achievements and recognitions in academic excellence.
        </p>
      </div>

      {/* PDF Section */}
      <div className="mt-12 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-4">Journal PDF</h2>
        <div className="bg-white shadow-md p-6 rounded-xl">
          {/* Embedded PDF */}
          <iframe
            src="/files/journal.pdf"
            className="w-full h-96 border rounded-lg"
            title="Journal PDF"
          ></iframe>

          {/* Download Button */}
          <a
            href="/files/journal.pdf"
            download
            className="mt-4 inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            <FileText size={18} /> Download PDF
          </a>
        </div>
      </div>
    </div>
  );
};

export default Journals;
