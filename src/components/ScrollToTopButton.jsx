// components/ScrollToTopButton.jsx
import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleButton = () => {
      setIsVisible(window.scrollY > 300); // Show after 300px scroll
    };

    window.addEventListener("scroll", toggleButton);
    return () => window.removeEventListener("scroll", toggleButton);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 bg-fuchsia-600 hover:bg-fuchsia-800 text-white p-3 rounded-full shadow-lg transition"
      >
        <FaArrowUp className="w-5 h-5 sm:w-8 sm:h-8" />
      </button>
    )
  );
};

export default ScrollToTopButton;
