import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { ShoppingCart, Car, Heart, Factory, Leaf, Bus, GraduationCap, TramFront } from "lucide-react";

const industryData = [
  {
    icon: ShoppingCart,
    title: "Retail & E-Commerce",
    description:
      "Fast, flexible delivery that keeps your customers smiling and your stock moving",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "End-to-end logistics for the transportation of raw materials and finished products",
  },
  {
    icon: Car,
    title: "Automotive",
    description:
      "Secure and efficient transportation for automotive parts and components",
  },
  {
    icon: Heart,
    title: "Healthcare",
    description:
      "Safe and timely deliveries of sensitive medical equipment and pharmaceuticals",
  },
  {
    icon: Leaf,
    title: "Renewable Energy",
    description:
      "Specialized logistics for sustainable energy equipment and materials",
  },
  {
    icon: Bus,
    title: "Private Transportation",
    description:
      "Fleet management and dispatch solutions for private bus operators",
  },
  {
    icon: GraduationCap,
    title: "School Boards",
    description:
      "Safe and reliable transportation solutions for student transport services",
  },
  {
    icon: TramFront,
    title: "Shuttle Services",
    description:
      "Efficient route planning and tracking for employee and airport shuttles",
  },
  {
    icon: Bus,
    title: "Charter Bus Operators",
    description:
      "Complete technology solutions for charter bus operations and bookings",
  },
];

export const IndustriesSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#FEF2F2] py-16 md:py-20 lg:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="mb-12 md:mb-16 lg:mb-20 [font-family:'Anton',Helvetica] font-normal text-[#373d46] text-3xl md:text-4xl lg:text-5xl text-center tracking-[0.80px] leading-tight lg:leading-[90px]">
          Industries We Serve
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {industryData.map((industry, index) => {
            const IconComponent = industry.icon;
            return (
              <Card
                key={index}
                className="h-80 md:h-80 lg:h-96 bg-white rounded-2xl border border-solid border-[#e3e3e3]"
              >
                <CardContent className="flex flex-col h-full items-start justify-between p-4 md:p-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex items-center justify-center bg-[#2563eb]/10 rounded-lg flex-shrink-0">
                    <IconComponent className="w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 text-[#2563eb]" />
                  </div>

                  <div className="flex flex-col items-start gap-3 w-full">
                    <h3 className="w-full [font-family:'Inter',Helvetica] font-semibold text-[#373d46] text-lg md:text-xl tracking-[-0.25px] leading-tight md:leading-[30px]">
                      {industry.title}
                    </h3>

                    <p className="w-full [font-family:'Inter',Helvetica] font-normal text-[#686e75] text-sm md:text-base tracking-tight md:leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
