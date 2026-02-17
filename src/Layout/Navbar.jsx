import React, { useEffect, useState } from "react";
import { RiVipCrown2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 ${scrolled
      ? "bg-white shadow-md"
      : "bg-transparent"
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <div
          className={`text-2xl font-bold transition-colors duration-300 ${scrolled ? "text-emerald-800" : "text-white"
            }`}
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Tera Farm
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#home" className="transition-colors duration-300 hover:text-emerald-600 text-gray-700">
            Home
          </a>

          <a href="#how-it-works" className="transition-colors duration-300 hover:text-emerald-600 text-gray-700">
            How It Works
          </a>

          <a href="#why-choose-us" className="transition-colors duration-300 hover:text-emerald-600 text-gray-700">
            Why Choose Us
          </a>

          <a href="#contact" className="transition-colors duration-300 hover:text-emerald-600 text-gray-700">
            Contact
          </a>

          <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-full hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap">
            Reserve Your Plot
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden">
          <i className="ri-menu-line text-2xl text-gray-700"></i>
        </button>

      </div>
    </nav>

  );
};

export default Navbar;
