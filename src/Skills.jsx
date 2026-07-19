import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { IoLogoVercel } from "react-icons/io5";
import { SiNetlify } from "react-icons/si";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
} from "react-icons/si";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 className="text-4xl md:text-5xl text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt className="text-4xl md:text-5xl text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs className="text-4xl md:text-5xl text-yellow-400" /> },
    { name: "React", icon: <FaReact className="text-4xl md:text-5xl text-cyan-400" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-4xl md:text-5xl text-sky-400" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-4xl md:text-5xl text-green-500" /> },
    { name: "Express.js", icon: <SiExpress className="text-4xl md:text-5xl text-gray-300" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-4xl md:text-5xl text-green-400" /> },
    { name: "Git", icon: <FaGitAlt className="text-4xl md:text-5xl text-orange-600" /> },
    { name: "GitHub", icon: <FaGithub className="text-4xl md:text-5xl text-white" /> },
    { name: "Vercel", icon: <IoLogoVercel className="text-4xl md:text-5xl text-white" /> },
    { name: "Netlify", icon: <SiNetlify className="text-4xl md:text-5xl text-cyan-400" /> },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-950 text-white py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">


        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-14">
          Technologies I Use
        </h2>


        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5 md:gap-8">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-2xl p-5 md:p-8 flex flex-col items-center justify-center shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-2 transition duration-300"
            >
              {skill.icon}

              <h3 className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-center">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;