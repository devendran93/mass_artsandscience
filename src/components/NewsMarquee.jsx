import { motion as Motion } from 'framer-motion';

const NewsMarquee = () => {
  return (
    <div className="relative w-full z-20 overflow-x-hidden">
      {/* Box container */}
      <div className="h-5 overflow-x-hidden w-full">
        {/* Marquee container */}
        <Motion.div
          className="absolute whitespace-nowrap text-sm font-bold text-black  px-4"
          initial={{ x: '100%' }} // Start from the right side
          animate={{ x: '-100%' }} // Move to the left side
          transition={{
            x: {
              type: 'tween',   // Smooth animation
              ease: 'linear',  // Constant speed
              duration: 15,    // Time for one complete cycle
              repeat: Infinity, // Repeat infinitely
            },
          }}
          whileHover={{ x: 0 }} // Stop the animation when hovering
        >
          <p className="inline-block">
            Breaking News: New Developments in Technology! &bull; Upcoming Event
            in the City! &bull; Join Us for the Webinar Tomorrow! &bull; More Updates Soon!
          </p>
        </Motion.div>
      </div>
    </div>
  );
};

export default NewsMarquee;
