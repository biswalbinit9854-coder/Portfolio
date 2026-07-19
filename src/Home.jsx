import React from "react";
import img from "./Images/image.png";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center px-4 sm:px-6 md:px-16 pt-24 pb-10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">


        <div className="flex justify-center order-1 md:order-2">
          <img
            src={img}
            alt="Profile"
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.5)]"
          />
        </div>


        <div className="order-2 md:order-1 text-center md:text-left">

          <p className="text-cyan-400 text-2xl sm:text-3xl md:text-4xl font-medium">
            I'm
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mt-2 leading-tight">
            Binit Kumar Biswal
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold text-gray-300 mt-4">
            Full Stack Web Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-7 md:leading-8 max-w-xl mx-auto md:mx-0 text-sm sm:text-base">
            I'm a passionate B.Tech student and aspiring Full Stack Web Developer
            with a strong interest in building modern, responsive, and
            user-friendly web applications. I specialize in React.js, Tailwind
            CSS, JavaScript, and the MERN Stack, and I enjoy turning ideas into
            clean, interactive, and scalable digital experiences while
            continuously learning new technologies and improving my development
            skills.
          </p>


          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4 mt-8">

            <a
              href="https://bennetts-vet-git-master-biswalbinit9854-coders-projects.vercel.app/"
              className="bg-cyan-500 hover:bg-cyan-600 px-7 py-3 rounded-full font-semibold transition text-center"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-7 py-3 rounded-full font-semibold transition text-center"
            >
              Contact
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;