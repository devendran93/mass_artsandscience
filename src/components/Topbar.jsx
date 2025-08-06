import { FaFacebook, FaTwitter, FaLinkedin, FaYoutube, FaInstagram,} from "react-icons/fa";
import {Link} from "react-router-dom";
import { motion as Motion} from 'framer-motion';

export default function TopBar() {
  const formattedDate = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-[#0B2E33] text-white font-medium text-sm py-3 px-4 flex flex-col md:flex-row items-center justify-between w-full gap-3 md:gap-8">
      
      {/* Contact Info */}
      <div className="flex flex-col sm:flex-row items-center gap-2 text-center">
        <span>📞 0435-2400299 | 9488012299</span>
      </div>

      {/* Date */}
      <div className="hidden sm:block">
        <span>📅 {formattedDate}</span>
      </div>

      {/* Social Icons */}
      <div className="flex gap-3 items-center mt-2 md:mt-0">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebook className="hover:text-blue-400 transition text-lg" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
          <FaTwitter className="hover:text-blue-400 transition text-lg" />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <FaYoutube className="hover:text-red-400 transition text-lg" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram className="hover:text-pink-400 transition text-lg" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin className="hover:text-blue-400 transition text-lg" />
        </a>
      </div>

      {/* Mobile-only Fee Payment Button */}
      {/* <Motion.div
        className="md:hidden mt-2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 12 }}
      >
        
        <button className="bg-[#00BFA6] text-white px-4 py-1.5 rounded-lg shadow hover:bg-[#009e8c] transition duration-300 font-bold">
          <Link to="/payment">💳 Fee Payment</Link>
        </button>
        
      </Motion.div> */}

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/+919488012299"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-50 bottom-10 left-5 bg-green-500 text-white rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-12 h-12"
        />
      </a>
    </div>
  );
}
