import React from "react";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-slate-950 text-white py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">


        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-16">
          My Education
        </h2>


        <div className="space-y-6 md:space-y-8">


          <div className="bg-slate-900 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-cyan-500/20 transition duration-300">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">

              <FaGraduationCap className="text-cyan-400 text-4xl md:text-5xl flex-shrink-0 text-white" />

              <div className="text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-semibold">
                  Bachelor of Technology (B.Tech)
                </h3>

                <p className="text-cyan-400 text-base md:text-lg">
                  GIET,Ghangapatna BBSR
                </p>

                <p className="text-gray-400 text-sm md:text-base">
                  2025 - 2029
                </p>
              </div>

            </div>
          </div>


          <div className="bg-slate-900 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-cyan-500/20 transition duration-300">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">

              <FaGraduationCap className="text-cyan-400 text-4xl md:text-5xl flex-shrink-0 text-white" />

              <div className="text-center sm:text-left">
                <h3 className="text-xl md:text-2xl font-semibold">
                  Higher Secondary (12th)
                </h3>

                <p className="text-cyan-400 text-base md:text-lg">
                  BIET H S SCHOOL
                </p>

                <p className="text-gray-400 text-sm md:text-base">
                  2023 - 2025
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;