import { useAnimation } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { motion as Motion} from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

const pdfFiles = [
  { name: "Government Order", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/gvtapproval.pdf" },
  { name: "Affiliation 2005", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/first provisional 2005.pdf" },
  { name: "Permanent Affiliation", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/permanent.pdf" },
  { name: "M.Phil Approval", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/mphil.pdf" },
  { name: "P.hD Approval", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/phd.pdf" },
  { name: "Affiliation 2023-24", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/extension affiliation 2023-2024.pdf" },
  { name: "Affiliation 2024-25", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/Affiliation_2024-2025.pdf" },
  { name: "M.Com Affiliation", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/mcom.pdf" },
  { name: "D.M.L.T", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/dmlt.pdf" },
  { name: "UGC 2f and 12B", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/2f12b.pdf" },
  { name: "MCA - Govt Order", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/mca.pdf" },
  { name: "MCA - Affiliation 2023-24", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/EOA_Report 23-24 MCA.pdf" },
  { name: "MCA - Affiliation 2024-25", file:  "../mass_artsandscience2/arts_images/pdf/Govt Orders/EOA REPORT 2024-2025 (MCA).pdf" },
  { name: "MBA - Govt Order", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/mba.pdf" },
  { name: "MBA - Affiliation 2023-24", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/EOA_Report 23-24 MBA.pdf" },
  { name: "MBA - Affiliation 2024-25", file: "../mass_artsandscience2/arts_images/pdf/Govt Orders/EOA REPORT 2024-2025(MBA).pdf" },
];

export default function GovernmentOrders() {
  const controls = useAnimation();
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentX, setCurrentX] = useState(0); // Start from 0 to track the current position
  const containerRef = useRef(null); // Reference to the container for dynamic width

  useEffect(() => {
    if (!isHovered && !isDragging) {
      controls.start({
        x: [currentX, "-50%"],
        transition: { ease: "linear", repeat: Infinity, duration: 20 },
      });
    }
  }, [isHovered, isDragging, controls, currentX]);

  // Dynamic drag constraints based on container width
  const calculateDragConstraints = () => {
    if (containerRef.current) {
      return {
        left: -containerRef.current.scrollWidth + window.innerWidth,
        right: 0,
      };
    }
    return { left: 0, right: 0 }; // Default fallback if the ref is null
  };

  return (
    <section className="relative w-full py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Government Orders
        </h2>

        {/* Scrolling Container with Mouse Drag */}
        <div
          ref={containerRef}
          className="overflow-hidden relative w-full cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setTimeout(() => {
              setCurrentX(prevX => prevX); // This keeps the current position after hover
            }, 300);
          }}
        >
          <Motion.div
            className="flex space-x-6"
            animate={controls}
            drag="x"
            dragConstraints={calculateDragConstraints()} // Dynamically calculate the constraints
            dragElastic={0.2} // Reduced to make drag feel more fluid
            dragMomentum={true} // Adding momentum for smoother stopping
            onDragStart={() => setIsDragging(true)}
            onDragEnd={(e, info) => {
              setIsDragging(false);
              setCurrentX(info.offset.x); // Keep the drag position after release
            }}
          >
            {[...pdfFiles, ...pdfFiles].map((pdf, index) => (
              <Motion.div
                key={index}
                whileHover={{ scale: 1.05 }} // Added a slight zoom effect
                transition={{ type: "spring", stiffness: 100 }}
                className="bg-white shadow-lg rounded-lg p-4 flex items-center space-x-4 border border-gray-300 min-w-[250px]"
              >
                <FaFilePdf className="text-red-500 text-4xl" />
                <a
                  href={pdf.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-gray-700 hover:text-red-500"
                >
                  {pdf.name}
                </a>
              </Motion.div>
            ))}
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
