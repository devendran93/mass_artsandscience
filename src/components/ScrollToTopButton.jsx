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
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-800 text-white p-3 rounded-full shadow-lg transition"
      >
        <FaArrowUp />
      </button>
    )
  );
};

export default ScrollToTopButton;
