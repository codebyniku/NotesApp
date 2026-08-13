import React, { useState } from "react";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

const HeroSection = ({ searchQuery }) => {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <div className="herosection">
      <HeroLeft activeTab={activeTab} setActiveTab={setActiveTab} />
      <HeroRight activeTab={activeTab} searchQuery={searchQuery} />
    </div>
  );
};

export default HeroSection;