import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl bg-white/20 backdrop-blur-md rounded-full shadow-lg z-50">

      <div className="flex justify-between items-center px-5 md:px-8 py-4">


        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Portfolio
        </h1>


        <ul className="hidden md:flex items-center gap-8 text-white font-medium">
          <li><a href="#home" className="hover:text-cyan-300">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-300">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-300">Skills</a></li>
          <li><a href="#education" className="hover:text-cyan-300">Education</a></li>
          <li><a href="#internship" className="hover:text-cyan-300">Internship</a></li>
          <li><a href="#contact" className="hover:text-cyan-300">Contact</a></li>
        </ul>


        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>


      {menuOpen && (
        <div className="md:hidden bg-slate-900 rounded-2xl mt-2 mx-2 py-4">
          <ul className="flex flex-col items-center gap-5 text-white font-medium">

            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                Skills
              </a>
            </li>

            <li>
              <a href="#education" onClick={() => setMenuOpen(false)}>
                Education
              </a>
            </li>

            <li>
              <a href="#internship" onClick={() => setMenuOpen(false)}>
                Internship
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>

          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;