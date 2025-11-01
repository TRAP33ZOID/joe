import React from "react";
import { Separator } from "../../../../components/ui/separator";

const services = [
  {
    number: "001",
    title: "Freight forwarding",
    description: "Fast and cost-effective transport",
  },
  {
    number: "002",
    title: "Warehousing",
    description: "Organized, efficient storage",
  },
  {
    number: "003",
    title: "Customs clearance",
    description: "Smooth international processing",
  },
  {
    number: "004",
    title: "Last-mile delivery",
    description: "Fast delivery to customers",
  },
  {
    number: "005",
    title: "Supply chain consulting",
    description: "Optimized logistics strategies",
  },
];

export const QuestionsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f5f7f9] py-16 md:py-20 lg:py-24 px-6 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 lg:gap-8">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight lg:leading-[90px] max-w-lg lg:max-w-xl">
            Tailored solutions for your needs
          </h2>

          <img
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain"
            src="/3d characters/Logistics Technology Integration.png"
            alt="Logistics technology integration 3D character"
          />
        </div>

        <div className="flex flex-col w-full max-w-[520px] lg:ml-auto">
          {services.map((service, index) => (
            <div key={service.number}>
              <div className="flex items-start justify-between py-5 gap-4">
                <div className="w-8 md:w-10 lg:w-11 [font-family:'Inter',Helvetica] font-semibold text-[#373d46] text-base md:text-lg lg:text-xl tracking-[-0.25px] leading-tight md:leading-relaxed flex-shrink-0">
                  {service.number}
                </div>

                <div className="flex flex-col flex-1 gap-2">
                  <h3 className="[font-family:'Inter',Helvetica] font-semibold text-[#373d46] text-base md:text-lg lg:text-xl tracking-[-0.25px] leading-tight md:leading-relaxed">
                    {service.title}
                  </h3>

                  <p className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-sm md:text-base lg:text-lg tracking-tight md:leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
              {index < services.length - 1 && (
                <Separator className="bg-[#e3e3e3]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
