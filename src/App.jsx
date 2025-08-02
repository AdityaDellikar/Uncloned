import React, { useState } from "react";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import RecruiterModal from "./components/RecruiterModal";
import DotGridBackground from "./components/DotGridBackground";
import PrincipleSection from "./components/PrincipleSection";
import CaseStudyStack from "./components/CaseStudyStack";
import CaseStudyFloatTitle from "./components/CaseStudyFloatTitle";
import LabsBento from "./components/LabsBento";
import FlowingAbout from "./components/FlowingAbout";
import Footer from "./components/Footer";
import FooterSection from "./components/FooterSection";


function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0f0f1c]" >
        <DotGridBackground />

      <div className="relative z-10" >
        <NavBar onRecuiterClick={() => setShowModal(true)} />
        <HeroSection />

      {showModal && <RecruiterModal onClose={() => setShowModal(false)} />}
      </div>
      <PrincipleSection />
      <CaseStudyFloatTitle />
      <CaseStudyStack />
      <LabsBento />
      <FlowingAbout />
      <Footer />
      <FooterSection />
    </div>
  );
}

export default App;
