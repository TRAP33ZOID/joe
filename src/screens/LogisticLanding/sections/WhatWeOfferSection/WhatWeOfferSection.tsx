export const WhatWeOfferSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#1e5ba8] py-16 md:py-20 lg:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-white text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight">
            What We Offer
          </h2>
        </div>

        {/* Services Grid */}
        <div className="space-y-12 md:space-y-16">
          {/* Express Delivery & Last-Mile Services */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="bg-gradient-to-r from-[#f27500] to-[#ff6b6b] rounded-2xl px-6 py-4 mb-6 inline-block">
              <h3 className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl">
                Express Delivery & Last-Mile Services
              </h3>
            </div>
            
            <div className="space-y-3 [font-family:'Inter',Helvetica] text-[#373d46] text-lg">
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Time-sensitive deliveries with live tracking & AI-optimized routes</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Rush, Same-day, overnight, and direct-to-door shipping</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Cross-border shipping made easy (Canada-U.S. expertise)</span>
              </p>
            </div>
          </div>

          {/* Fleet & Private Transportation Solutions */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="bg-gradient-to-r from-[#f27500] to-[#ff6b6b] rounded-2xl px-6 py-4 mb-6 inline-block">
              <h3 className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl">
                Fleet & Private Transportation Solutions
              </h3>
            </div>
            
            <div className="space-y-3 [font-family:'Inter',Helvetica] text-[#373d46] text-lg mb-6">
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Real-time GPS tracking & smart route management</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Dispatch automation & driver performance analytics</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span><strong>User-friendly mobile apps for:</strong></span>
              </p>
              <div className="ml-8 space-y-2">
                <p className="flex items-start gap-3">
                  <span className="text-[#f27500]">—</span>
                  <span>E-ticket purchasing</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-[#f27500]">—</span>
                  <span>QR code boarding</span>
                </p>
                <p className="flex items-start gap-3">
                  <span className="text-[#f27500]">—</span>
                  <span>Bus tracking & live notifications</span>
                </p>
              </div>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Simplified digital fare systems</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Automated scheduling & maintenance tracking</span>
              </p>
            </div>
            
            <div className="bg-[#fce8dc] rounded-xl px-6 py-4 mt-6">
              <p className="[font-family:'Inter',Helvetica] text-[#373d46] text-base">
                Ideal for <strong>private bus operators, charter services, employee shuttles, and schooltransportation</strong>
              </p>
            </div>
          </div>

          {/* Smart Freight & Cargo Logistics */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="bg-gradient-to-r from-[#f27500] to-[#ff6b6b] rounded-2xl px-6 py-4 mb-6 inline-block">
              <h3 className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl">
                Smart Freight & Cargo Logistics
              </h3>
            </div>
            
            <div className="space-y-3 [font-family:'Inter',Helvetica] text-[#373d46] text-lg">
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Worldwide Freight Forwarding Service,</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Full & Less-than-Container Load (FCL/LCL)</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Tailored freight forwarding solutions</span>
              </p>
            </div>
          </div>

          {/* Medical Logistics Support */}
          <div className="bg-white rounded-3xl p-8 md:p-12">
            <div className="bg-gradient-to-r from-[#f27500] to-[#ff6b6b] rounded-2xl px-6 py-4 mb-6 inline-block">
              <h3 className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl">
                Medical Logistics Support
              </h3>
            </div>
            
            <div className="space-y-3 [font-family:'Inter',Helvetica] text-[#373d46] text-lg">
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>Rapid, secure transport of lab tests, equipment & organs</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#1e5ba8] text-xl">●</span>
                <span>High-priority, temperature-controlled handling</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
