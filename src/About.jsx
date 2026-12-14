import React from "react";
import img from "./Images/Binit.png";

function About() {
  return (
    <section
      id="about"
      className="bg-slate-950 text-white py-16 px-5 sm:px-8 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">


        <div className="flex justify-center">
          <img
            src={img}
            alt="Binit Kumar Biswal"
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-3xl border-4 border-cyan-400 shadow-[0_0_35px_rgba(34,211,238,0.4)]"
          />
        </div>


        <div className="text-center md:text-left">
          <h5 className="text-cyan-400 uppercase tracking-widest font-semibold text-2xl">
            About Me
          </h5>

          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Full Stack Web Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 text-sm md:text-base">
            I am a passionate <span className="text-white font-semibold">B.Tech student</span> and aspiring
            <span className="text-cyan-400"> Full Stack Web Developer</span> who enjoys building modern,
            responsive, and user-friendly web applications.
          </p>

          <p className="text-gray-400 mt-5 leading-8 text-sm md:text-base">
            I specialize in <span className="text-white">React.js</span>,
            <span className="text-white"> Tailwind CSS</span>,
            <span className="text-white"> JavaScript</span>, and the
            <span className="text-white"> MERN Stack</span>. I love turning ideas into clean,
            interactive, and scalable digital experiences while continuously improving my skills.
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 text-center sm:text-left">
            <div>
              <h3 className="text-cyan-400 font-semibold">Name</h3>
              <p>Binit Kumar Biswal</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold">Education</h3>
              <p>B.Tech (2nd Year)</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold">Email</h3>
              <p className="break-all">biswalbinit9854@gmail.com</p>
            </div>

            <div>
              <h3 className="text-cyan-400 font-semibold">Location</h3>
              <p>Odisha, India</p>
            </div>
          </div>


          <div className="mt-10 flex justify-center md:justify-start">
            <a
              href="/resume.pdf"
              download
              className="px-7 py-3 bg-cyan-500 rounded-full font-semibold hover:bg-cyan-600 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;