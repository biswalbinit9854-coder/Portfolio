import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">


        <div className="flex justify-center items-center gap-6 sm:gap-8 text-2xl sm:text-3xl">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/binit-kumar-biswal-57830039b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BGhSZZs%2F3Qze3qORLZKbgoQ%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.instagram.com/biniit_47/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300 hover:scale-110"
          >
            <FaInstagram />
          </a>

        </div>


        <div className="border-t border-slate-800 mt-6 pt-5 text-center text-gray-400">

          <p className="text-sm sm:text-base">
            © {new Date().getFullYear()} Binit. All Rights Reserved.
          </p>

          <p className="mt-2 text-xs sm:text-sm">
            Built with using HTML, React, Tailwind CSS & JavaScript
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;