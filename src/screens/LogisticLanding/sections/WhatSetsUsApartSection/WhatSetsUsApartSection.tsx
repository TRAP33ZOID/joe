export const WhatSetsUsApartSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#F0FDFA] py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight lg:leading-[90px] mb-8 md:mb-12">
            What Sets Us Apart
          </h2>

          <div className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-lg md:text-xl tracking-[-0.25px] leading-relaxed space-y-6">
            <p className="flex items-start gap-3">
              <span className="text-[#1e5ba8] text-xl flex-shrink-0">●</span>
              <span>We treat your business like our own, tailoring every solution to your goals.</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#1e5ba8] text-xl flex-shrink-0">●</span>
              <span>We believe in partnership, not just service.</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#1e5ba8] text-xl flex-shrink-0">●</span>
              <span>We're always innovating, so you can always stay ahead.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
