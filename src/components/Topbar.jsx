import React, { useState, useEffect, useRef } from "react";
import { FaPhone, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function TopBar() {
  const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="bg-[#0B2E33] text-white text-sm px-4 py-2">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 flex-wrap" ref={menuRef}>

        {/* Left Side */}
        <div className="flex flex-col sm:flex-row items-center gap-4 flex-wrap">
          {/* Phone */}
          <div className="flex items-center gap-2">
            <FaPhone className="text-yellow-400 text-xl" />
            <span className="text-md" > 0435-2400299 | +91 9488012299</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-2">
            <FaEnvelope className="text-yellow-400 text-xl" />
            <span className="text-md" >mass@masscollege.in</span>
          </div>
        </div>
        
        {/* Dropdowns - Hidden on Mobile */}
        <div className="hidden sm:flex items-end gap-6 justify-end flex-1">
          {/* AICTE Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("aicte")}
              className="hover:text-yellow-400 flex items-center gap-1"
            >
              AICTE
            </button>
            {openMenu === "aicte" && (
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 bg-white text-black rounded-lg shadow-lg py-2 z-[999] min-w-max">
                <Link to="/govt-orders" className="block px-4 py-2 hover:bg-gray-100">
                  AICTE Approval
                </Link>
                <Link to="/mandatory-disclosure" className="block px-4 py-2 hover:bg-gray-100">
                  Mandatory Disclosure
                </Link>
              </div>
            )}
          </div>

          {/* Admission  */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("admission")}
              className="hover:text-yellow-400 flex items-center gap-1"
            >
              Admission
            </button>
            {openMenu === "admission" && (
              <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 bg-white text-black rounded-lg shadow-lg py-2 z-[999] min-w-max">
                <Link to="/academics/admission-procedure" className="block px-4 py-2 hover:bg-gray-100">
                  Admission Procedure
                </Link>
                <Link to="/academics/application-downloads" className="block px-4 py-2 hover:bg-gray-100">
                  Admission Form
                </Link>
              </div>
            )}
          </div>

          {/* Journals */}
          <div>
            <Link to="/journals" className="hover:text-yellow-400">
              Journals
            </Link>
          </div>

          {/* Courses */}
          <div>
            <Link to="/offered" className="hover:text-yellow-400">
              Courses
            </Link>
          </div>

          {/* Contact */}
          <div>
            <Link to="/contactus" className="hover:text-yellow-400">
              Contact
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
