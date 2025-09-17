import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import {Link} from "react-router-dom";

const BASE = "/mass_artsandscience";

const Footer = () => {
  return (
    <footer className="bg-[#0B2E33] text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Logo & Vision */}
        <div className="space-y-4">
          <img 
            src = "/mass_artsandscience/arts_images/images/logo.jpg"
            alt="College Logo" 
            className="h-16" 
          />
          <h3 className="text-xl font-bold">Our Vision</h3>
          <p className="text-gray-400 text-justify">
          Motivating students to acquire excellence and technical talents and to create skills and personality development with a sense of social responsibility, so that they can face globel level competition.
          </p>
        </div>

        {/* Column 2: Useful Links & Social Media */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Useful Links</h3>
          <ul className="text-gray-400 space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><Link to="/offered" className="hover:text-white">Courses</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link to="/placement" className="hover:text-white">Placements</Link></li>
            <li><Link to="/contactus" className="hover:text-white">Contact Us</Link></li>
          </ul>

          {/* Social Media Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaYoutube />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-2xl">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Column 3: Contact Form */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <form className="space-y-2">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
            ></textarea>
            <button
              type="submit"
              className="bg-[#20535a] hover:bg-[#B8E3E9] px-4 py-2 rounded text-white hover:text-black font-bold w-full transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="text-center text-white text-sm mt-6 border-t border-gray-700 pt-4">
        Copyright © {new Date().getFullYear()} MASS Group of Institutions, Designed & Developed by EDPM
      </div>
    </footer>
  );
};

export default Footer;
