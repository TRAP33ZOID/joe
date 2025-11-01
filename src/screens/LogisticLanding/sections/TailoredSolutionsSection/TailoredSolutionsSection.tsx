import React from "react";

export const TailoredSolutionsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#F5F3FF] py-16 md:py-20 lg:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="flex flex-col gap-6 lg:gap-8 max-w-lg lg:max-w-xl">
            <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight lg:leading-[90px]">
              Eco-logistics: Delivering for you and the planet
            </h2>

            <p className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-base md:text-lg lg:text-xl tracking-[-0.25px] leading-relaxed">
              We don&apos;t just move products — we move toward a greener
              future. Our eco-friendly solutions help reduce your carbon
              footprint with optimized routes, energy-efficient vehicles, and
              sustainable warehousing. Better for the planet, better for your
              brand
            </p>
          </div>

          <img
            className="w-full h-80 md:h-96 lg:h-[500px] object-contain"
            src="/3d characters/Parcel Sorting.png"
            alt="Parcel sorting 3D character - sustainable logistics operations"
          />
        </div>
      </div>
    </section>
  );
};
