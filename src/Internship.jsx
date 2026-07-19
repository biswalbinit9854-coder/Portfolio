import React from "react";
import { FaBriefcase } from "react-icons/fa";

function Internship() {
  return (
    <section
      id="internship"
      className="min-h-screen bg-slate-950 text-white py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">


        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-16">
          Internship
        </h2>


        <div className="bg-slate-900 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-cyan-500/20 transition duration-300">

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">


            <FaBriefcase className="text-cyan-400 text-4xl md:text-5xl flex-shrink-0 text-white" />


            <div className="text-center sm:text-left">

              <h3 className="text-xl md:text-2xl font-semibold">
                Web Development Intern
              </h3>

              <a
                href="https://www.qlith.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-lg md:text-2xl text-cyan-400 hover:text-cyan-300 transition"
              >
                Qlith Innovation
              </a>

              <p className="text-gray-400 mt-2 text-sm md:text-base">
                June 2026 – August 2026
              </p>

              <p className="text-gray-300 mt-4 leading-7 text-sm sm:text-base">
                Worked on developing responsive and user-friendly web
                applications using React.js, Tailwind CSS, JavaScript, and
                modern web technologies. Collaborated with the development team
                on real-world projects, implemented reusable UI components,
                fixed bugs, and enhanced frontend performance while gaining
                hands-on experience with industry-standard development
                practices.
              </p>



            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Internship;