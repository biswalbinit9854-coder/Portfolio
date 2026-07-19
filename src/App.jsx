import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Skills from "./Skills";
import Education from "./Education";
import Internship from "./Internship";
import Contact from "./Contact";
import Form from "./Form";
import Footer from "./Footer";

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950">
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Education />
      <Internship />
      <Contact />
      <Form />
      <Footer />
    </div>
  );
}

export default App;