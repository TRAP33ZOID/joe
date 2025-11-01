import React from "react";
import { HeroSection } from "./sections/HeroSection";
import { EcoLogisticsSection } from "./sections/EcoLogisticsSection";
import { FooterSection } from "./sections/FooterSection";
import { LogisticsSection } from "./sections/LogisticsSection";
import { QuestionsSection } from "./sections/QuestionsSection";
import { RealTimeTrackingSection } from "./sections/RealTimeTrackingSection";
import { SmartLogisticsSection } from "./sections/SmartLogisticsSection";
import { TailoredSolutionsSection } from "./sections/TailoredSolutionsSection";
import { TrustedPartnerSection } from "./sections/TrustedPartnerSection";
import { TeamsSection } from "./sections/TeamsSection";

export const LogisticLanding = (): JSX.Element => {
  return (
    <div
      className="flex flex-col bg-white"
      data-model-id="1:3"
    >
      <HeroSection />
      <div id="services">
        <TrustedPartnerSection />
        <SmartLogisticsSection />
        <TailoredSolutionsSection />
        <LogisticsSection />
      </div>
      <div id="company">
        <QuestionsSection />
        <TeamsSection />
      </div>
      <div id="features">
        <EcoLogisticsSection />
        <RealTimeTrackingSection />
      </div>
      <div id="contact">
        <FooterSection />
      </div>
    </div>
  );
};
