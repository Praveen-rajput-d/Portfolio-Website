import React from "react";

import Navbar from "./Components/Navbar/Navbar";
import About from "./Components/About/About";
import Skills from "./Components/Skills/Skills";
import Work from "./Components/Work/Work";
import Experience from "./Components/Experiences/Experience";
import Footer from "./Components/Footer/Footer";
import Education from "./Components/Education/Education";
import Contact from "./Components/Contact/contact";


function App() {
  return (
    <div className="relative min-h-screen bg-[#050414]">
      
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
      </div>

      {/* Website Content */}
      <div className="relative z-10 pt-20">
        <Navbar />
        <About />
        <Skills />
      
        <Experience />
          <Work />
        <Education />
        <Contact />
        <Footer />
      </div>

    </div>
  );
}

export default App;