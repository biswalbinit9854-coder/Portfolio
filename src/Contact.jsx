import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-950 text-white flex items-center py-16 md:py-20 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto w-full">


        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-12">
          Get In Touch
        </h2>


        <div className="bg-slate-900 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl border border-slate-800">

          <div className="space-y-5 md:space-y-8">


            <div className="flex items-center gap-4 md:gap-5">
              <FaEnvelope className="text-cyan-400 text-2xl md:text-3xl flex-shrink-0 text-white" />

              <div>
                <h3 className="text-lg md:text-xl font-semibold">
                  Email
                </h3>

                <p className="text-sm md:text-base text-gray-400 break-all">
                  biswalbinit9854@gmail.com
                </p>
              </div>
            </div>


            <div className="flex items-center gap-4 md:gap-5">
              <FaPhoneAlt className="text-cyan-400 text-2xl md:text-3xl flex-shrink-0 text-white" />

              <div>
                <h3 className="text-lg md:text-xl font-semibold">
                  Phone
                </h3>

                <p className="text-sm md:text-base text-gray-400">
                  +91 9337619936
                </p>
              </div>
            </div>


            <div className="flex items-center gap-4 md:gap-5">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl md:text-3xl flex-shrink-0 text-white" />

              <div>
                <h3 className="text-lg md:text-xl font-semibold">
                  Location
                </h3>

                <p className="text-sm md:text-base text-gray-400">
                  Dhenkanal, Odisha
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;