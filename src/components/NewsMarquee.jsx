import { motion } from "framer-motion";

const NewsMarquee = () => {
  return (
    <div className="relative w-full z-20 overflow-hidden bg-yellow-100">
      {/* Duplicate the text so it loops seamlessly */}
      <motion.div
        className="flex whitespace-nowrap text-sm font-bold text-black gap-16 px-4"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          ease: "linear",
          duration: 20, // Adjust speed
          repeat: Infinity,
        }}
      >
        <span>
          Independence Day Flag Hoisting on August 15! &bull; Admission Open! &bull; 
          Fresher Inauguration Function! &bull; More Updates Soon!
        </span>
        <span>
          Independence Day Flag Hoisting on August 15! &bull; Admission Open! &bull; 
          Fresher Inauguration Function! &bull; More Updates Soon!
        </span>
      </motion.div>
    </div>
  );
};

export default NewsMarquee;
