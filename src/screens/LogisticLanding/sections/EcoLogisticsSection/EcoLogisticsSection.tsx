import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const EcoLogisticsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f0f4f8] py-16 md:py-20 lg:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex items-center justify-center">
            <img
              className="w-full max-w-sm md:max-w-md lg:max-w-lg h-64 md:h-80 lg:h-96 rounded-2xl overflow-hidden object-cover"
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop&crop=center"
              alt="Global logistics network with world map and international shipping routes"
            />
          </div>

          <div className="flex flex-col gap-6 lg:gap-8 max-w-lg lg:max-w-xl">
            <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight lg:leading-[90px]">
              Your trusted partner, Anywhere in the world
            </h2>

            <p className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-base md:text-lg lg:text-xl tracking-[-0.25px] leading-relaxed">
              We don&apos;t just move products — we move toward a greener
              future. Our eco-friendly solutions help reduce your carbon
              footprint with optimized routes, energy-efficient vehicles, and
              sustainable warehousing. Better for the planet, better for your
              brand
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
