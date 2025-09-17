import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

const Footer = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    try {
      const res = await fetch("./contactmail.php", {
        method: "POST",
        body: formData,
      });
      const text = await res.text();
      alert(text); // Response from PHP
      e.target.reset();
    } catch (err) {
      alert("Error sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0B2E33] text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Logo & Vision */}
        <div className="space-y-4">
          <img
            src="/mass_artsandscience/arts_images/images/logo.jpg"
            alt="College Logo"
            className="h-16"
          />
          <h3 className="text-xl font-bold">Our Vision</h3>
          <p className="text-gray-400 text-justify text-sm">
            Motivating students to acquire excellence and technical talents and to create skills and personality development with a sense of social responsibility, so that they can face global level competition.
          </p>
        </div>

        {/* Column 2: Useful Links & Social Media */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Useful Links</h3>
          <ul className="text-gray-400 space-y-2">
            <li><a href="/" className="hover:text-white transition duration-300">Home</a></li>
            <li><Link to="/offered" className="hover:text-white transition duration-300">Courses</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition duration-300">Gallery</Link></li>
            <li><Link to="/placement" className="hover:text-white transition duration-300">Placements</Link></li>
            <li><Link to="/contactus" className="hover:text-white transition duration-300">Contact Us</Link></li>
          </ul>

          <div className="flex space-x-4 mt-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-white text-2xl"><FaFacebook /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-gray-400 hover:text-white text-2xl"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-white text-2xl"><FaInstagram /></a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-gray-400 hover:text-white text-2xl"><FaYoutube /></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-white text-2xl"><FaLinkedin /></a>
          </div>
        </div>

        {/* Column 3: Contact Form */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>
          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              className="w-full p-2 rounded bg-[#B8E3E9] text-black outline-none"
              required
            ></textarea>
            <button
              type="submit"
              disabled={loading}
              className={`bg-[#20535a] hover:bg-[#B8E3E9] px-4 py-2 rounded text-white hover:text-black font-bold w-full transition duration-300 ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-white text-sm mt-6 border-t border-gray-700 pt-4">
        Copyright © {new Date().getFullYear()} MASS Group of Institutions, Designed & Developed by EDPM
      </div>
    </footer>
  );
};

export default Footer;
