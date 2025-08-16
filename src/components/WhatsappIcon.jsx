// WhatsAppFloat.jsx
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppIcon = () => {
  return (
    <a
      href="https://wa.me/919876543210" // Replace with your WhatsApp number
      className="fixed bottom-5 left-5 bg-green-500 text-white p-3 rounded-full shadow-lg 
                 hover:bg-green-600 transition-all duration-300 z-50"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp className="w-5 h-5 sm:w-8 sm:h-8" />
    </a>
  );
};

export default WhatsAppIcon;
