import React from "react";

export const TrustedPartnerSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f9f9f9] py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-16">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start max-w-7xl mx-auto">
        <img
          className="w-full md:w-80 lg:w-96 h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden flex-shrink-0 object-cover"
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&crop=center"
          alt="Professional logistics team collaborating on warehouse operations"
        />

        <div className="flex flex-col gap-6 lg:gap-8 flex-1 md:pl-6">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight lg:leading-[90px]">
            Logistics that move your business
          </h2>

          <p className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-lg md:text-xl tracking-[-0.25px] leading-relaxed max-w-md lg:max-w-[433px]">
            In the fast-paced world of global trade, timing is everything. With
            our logistics expertise, we don&#39;t just deliver goods — we
            deliver peace of mind. From precise coordination to lightning-fast
            execution, we are your go-to logistics partner that makes sure your
            supply chain never misses a beat
          </p>
        </div>
      </div>
    </section>
  );
};
