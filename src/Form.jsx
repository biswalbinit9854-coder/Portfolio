import React, { useState, useEffect } from "react";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("lastContact"));

    if (savedData) {
      setFormData(savedData);
    }
  }, []);

  const handleChange = (e) => {
    const updatedData = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    setFormData(updatedData);

    localStorage.setItem("lastContact", JSON.stringify(updatedData));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingData =
      JSON.parse(localStorage.getItem("contactData")) || [];

    existingData.push(formData);

    localStorage.setItem("contactData", JSON.stringify(existingData));

    alert("Message Saved Successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    localStorage.removeItem("lastContact");
  };

  return (
    <section
      id="form"
      className="min-h-screen bg-slate-950 flex items-center justify-center px-4 sm:px-6 py-16 md:py-20"
    >
      <div className="w-full max-w-2xl bg-slate-900 rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl border border-slate-800">

        <h2 className="text-3xl sm:text-4xl font-bold text-center text-white">
          Message Box
        </h2>

        <p className="text-center text-gray-400 mt-3 mb-8 text-sm sm:text-base">
          Feel free to send me a message.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">

          <div>
            <label className="block mb-2 text-gray-300 text-sm sm:text-base">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 sm:p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-cyan-400 text-sm sm:text-base"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300 text-sm sm:text-base">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 sm:p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-cyan-400 text-sm sm:text-base"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-300 text-sm sm:text-base">
              Message
            </label>

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 sm:p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-cyan-400 resize-none text-sm sm:text-base"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition duration-300 cursor-pointer"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Form;