import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaUser, FaPaperPlane, FaMobileAlt } from "react-icons/fa";

export default function ContactUs() {
  return (
    <div className="bg-white py-10 px-4 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Left Side - Contact Info */}
        <div className="bg-white shadow-lg rounded-lg">
          <div className="bg-[#1a555e] text-white text-center py-4 rounded-t-lg text-xl font-bold">
            Get In Touch With Us Now!
          </div>
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-center text-gray-700">
            <div>
              <FaPhoneAlt className="text-5xl mx-auto mb-2 text-blue-600" />
              <h4 className="font-bold text-lg">Phone Number</h4>
              <p>0435 2420299</p>
              <p>+91 94880 12299</p>
            </div>
            <div>
              <FaEnvelope className="text-5xl mx-auto mb-2 text-blue-600" />
              <h4 className="font-bold text-lg">Email</h4>
              <p>mass@masscollege.in</p>
            </div>
            <div>
              <FaMapMarkerAlt className="text-5xl mx-auto mb-2 text-blue-600" />
              <h4 className="font-bold text-lg">Location</h4>
              <p>Chennai Salai, Kallapuliyur Village, Kumbakonam - 612 501</p>
            </div>
            <div>
              <FaClock className="text-5xl mx-auto mb-2 text-blue-600" />
              <h4 className="font-bold text-lg">Working Hours</h4>
              <p>Monday to Saturday</p>
              <p>09:00 AM to 02.30 PM</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-[#e5e7eb] shadow-lg rounded-lg">
          <div className="bg-[#1a555e] text-white text-center py-4 rounded-t-lg text-xl font-bold">
            Contact Us
          </div>
          <form className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center border rounded px-3 py-2 bg-white">
                <FaUser className="text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Name *"
                  className="w-full focus:outline-none"
                  autoComplete="off"
                  required
                />
              </div>
              <div className="flex items-center border rounded px-3 py-2 bg-white">
                <FaMobileAlt className="text-gray-500 mr-2" />
                <input
                  type="tel"
                  placeholder="Mobile No *"
                  className="w-full focus:outline-none"
                  autoComplete="off"
                  required
                />
              </div>
              <div className="flex items-center border rounded px-3 py-2 bg-white">
                <FaEnvelope className="text-gray-500 mr-2" />
                <input
                  type="email"
                  placeholder="Email ID *"
                  className="w-full focus:outline-none"
                  autoComplete="off"
                  required
                />
              </div>
            </div>

            <textarea
              placeholder="Message"
              rows="4"
              className="w-full border rounded px-3 py-2 bg-white focus:outline-none"
            />

            <button
              type="submit"
              className="bg-[#1d3f72] text-white justify-self-center flex items-center justify-center gap-2 px-6 py-2 rounded hover:bg-blue-800 transition duration-300"
            >
              Submit <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
