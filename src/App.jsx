import React from "react";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Deliver from "./components/Deliver.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <div className="container">
        <Skills />
        <Projects />
        <Testimonials />
        <Services />
        <Process />
        <Deliver />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
