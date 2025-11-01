import React from "react";

export const TrustedPartnerSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f9f9f9] py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-16">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
        <img
          className="w-full md:w-1/2 lg:w-[55%] h-auto aspect-video md:aspect-auto md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden flex-shrink-0 object-cover"
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&crop=center"
          alt="Professional logistics team collaborating on warehouse operations"
        />

        <div className="flex flex-col gap-6 lg:gap-8 flex-1">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight lg:leading-[90px]">
            Who We Are
          </h2>

          <div className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-lg md:text-xl tracking-[-0.25px] leading-relaxed space-y-4">
            <p>
              At <strong>Joelisa Logistics</strong>, we're more than just a logistics company; we're your trusted partner for smarter, faster, safe and more efficient operations.
            </p>
            
            <p>
              Headquartered in <strong>Toronto, Ontario</strong>, we've spent over <strong>7 years</strong> delivering tech-powered logistics and transport solutions across diverse industries.
            </p>
            
            <p>
              Now, we're extending our expertise into the <strong>private bus and transportation sector</strong>, helping operators modernize their systems with <strong>user-friendly technology</strong>, smarter planning tools, and <strong>seamless digital experiences</strong> all focusing on safety.
            </p>
            
            <p>
              We believe in <strong>win-win relationships</strong>, your success is our success. That's why we take time to understand your goals, customize every solution, and deliver on what matters most.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
