import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  // Menu click and smooth scrolling
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navbar menu items
  const menuitems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Learning" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#050414]/80 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Navbar Container */}
      <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <div
          className="text-lg font-bold cursor-pointer whitespace-nowrap"
          onClick={() => handleMenuItemClick("about")}
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Praveen</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-[#8245ec]">Kumar</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-7 text-gray-300">
          {menuitems.map((item) => (
            <li
              key={item.id}
              className={`cursor-pointer transition-colors duration-300 hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""
              }`}
            >
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Media Icons */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://github.com/Praveen-rajput-d"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec] transition-colors"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://www.linkedin.com/in/praveen-rajput-b75540325?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-[#8245ec] transition-colors"
          >
            <FaLinkedin size={22} />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {isOpen ? (
            <FiX
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <FiMenu
              className="text-3xl text-[#8245ec] cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-1/2 -translate-x-1/2 w-4/5 bg-[#050414]/95 backdrop-blur-lg rounded-lg shadow-lg">
          <ul className="flex flex-col items-center gap-5 py-6 text-gray-300">
            {menuitems.map((item) => (
              <li
                key={item.id}
                className={`cursor-pointer hover:text-[#8245ec] ${
                  activeSection === item.id ? "text-[#8245ec]" : ""
                }`}
              >
                <button onClick={() => handleMenuItemClick(item.id)}>
                  {item.label}
                </button>
              </li>
            ))}

            {/* Mobile Social Icons */}
            <div className="flex items-center gap-5 pt-2">
              <a
                href="https://github.com/Praveen-rajput-d"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#8245ec]"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/praveen-rajput-b75540325?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#8245ec]"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;