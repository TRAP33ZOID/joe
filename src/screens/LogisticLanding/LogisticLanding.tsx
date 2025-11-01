import React from "react";
import { HeroSection } from "./sections/HeroSection";
import { EcoLogisticsSection } from "./sections/EcoLogisticsSection";
import { FooterSection } from "./sections/FooterSection";
import { IndustriesSection } from "./sections/IndustriesSection";
import { ServicesListSection } from "./sections/ServicesListSection";
import { FAQSection } from "./sections/FAQSection";
import { TailoredSolutionsSection } from "./sections/TailoredSolutionsSection";
import { WhoWeAreSection } from "./sections/WhoWeAreSection";
import { TeamsSection } from "./sections/TeamsSection";
import { VisionMissionSection } from "./sections/VisionMissionSection";
import { WhyJoelisaSection } from "./sections/WhyJoelisaSection";
import { WhatSetsUsApartSection } from "./sections/WhatSetsUsApartSection";

export const LogisticLanding = (): JSX.Element => {
  return (
    <div
      className="flex flex-col bg-white overflow-x-hidden w-full"
      data-model-id="1:3"
      style={{ maxWidth: '100vw' }}
    >
      <HeroSection />
      <div id="services">
        <WhoWeAreSection />
        <VisionMissionSection />
        <TailoredSolutionsSection />
        <IndustriesSection />
      </div>
      <div id="company">
        <ServicesListSection />
        <WhyJoelisaSection />
        <WhatSetsUsApartSection />
        <TeamsSection />
      </div>
      <div id="features">
        <EcoLogisticsSection />
        <FAQSection />
      </div>
      <div id="contact">
        <FooterSection />
      </div>
    </div>
  );
};
