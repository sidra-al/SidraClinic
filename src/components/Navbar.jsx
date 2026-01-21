import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaUser, FaUserPlus, FaGlobe, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false); // حالة القائمة في الموبايل

  const toggleLanguage = () => {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-md font-cairo text-neutral-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="flex items-center transform hover:scale-105 transition-transform">
          <img
            src={logo}
            alt="Sidra Clinic"
            className="h-12 md:h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex items-center gap-8 font-bold text-lg">
          <Link to="/" className="relative hover:text-teal-600 transition group">
            {t("nav.home")}
            <span className="absolute inset-x-0 bottom-[-4px] h-0.5 bg-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
          <Link to="/doctors" className="relative hover:text-teal-600 transition group">
            {t("nav.booking")}
            <span className="absolute inset-x-0 bottom-[-4px] h-0.5 bg-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
          <Link to="/admin/bookings" className="relative hover:text-teal-600 transition group">
            {t("nav.bookings")}
            <span className="absolute inset-x-0 bottom-[-4px] h-0.5 bg-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
        </div>

        {/* Desktop Buttons & Language */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="p-2 text-teal-700 hover:bg-teal-50 rounded-full transition flex items-center gap-2 border border-transparent hover:border-teal-200"
          >
            <FaGlobe /> <span className="text-sm uppercase">{i18n.language}</span>
          </button>

          <Link
            to="/login"
            className="flex items-center gap-2 px-5 py-2 text-teal-700 font-bold hover:bg-teal-50 rounded-lg transition"
          >
            <FaUser /> {t("nav.login")}
          </Link>

          <Link
            to="/signup"
            className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 shadow-lg shadow-teal-200 hover:shadow-none transition-all active:scale-95"
          >
            <FaUserPlus /> {t("nav.signup")}
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden flex items-center gap-4">
           <button onClick={toggleLanguage} className="text-teal-700 text-xl">
             <FaGlobe />
           </button>
          <button 
            onClick={toggleMenu} 
            className="text-teal-700 text-2xl focus:outline-none"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar (Slide Down) */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out bg-white border-t border-teal-50 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-6 space-y-4 font-bold text-center">
          <Link to="/" onClick={toggleMenu} className="py-2 hover:bg-teal-50 rounded-md text-teal-800 transition">
            {t("nav.home")}
          </Link>
          <Link to="/doctors" onClick={toggleMenu} className="py-2 hover:bg-teal-50 rounded-md text-teal-800 transition">
            {t("nav.booking")}
          </Link>
          <Link to="/admin/bookings" onClick={toggleMenu} className="py-2 hover:bg-teal-50 rounded-md text-teal-800 transition">
            {t("nav.bookings")}
          </Link>
          <hr className="border-teal-100" />
          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              onClick={toggleMenu}
              className="flex justify-center items-center gap-2 py-3 border border-teal-600 text-teal-700 rounded-lg"
            >
              <FaUser /> {t("nav.login")}
            </Link>
            <Link
              to="/signup"
              onClick={toggleMenu}
              className="flex justify-center items-center gap-2 py-3 bg-teal-600 text-white rounded-lg shadow-md"
            >
              <FaUserPlus /> {t("nav.signup")}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;