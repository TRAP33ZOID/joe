export const WhyJoelisaSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#FDF4FF] py-12 md:py-16 lg:py-20 px-6 md:px-12 lg:px-16">
      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 lg:gap-8 flex-1">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-[#373d46] text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight lg:leading-[90px]">
            Why Joelisa?
          </h2>

          <div className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-lg md:text-xl tracking-[-0.25px] leading-relaxed space-y-4">
            <p className="flex items-start gap-3">
              <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
              <span><strong>Effortless Tech</strong>: Our mobile apps and dashboards make planning, tracking, and ticketing simple—for both operators and passengers.</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
              <span><strong>Safety Come First</strong>: transportation safety is our top priority. We follow high safety standards, strict protocols and industry best practices</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
              <span><strong>People-First Approach</strong>: We believe in trust, transparency, and long-term relationships.</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
              <span><strong>Toronto Advantage</strong>: Based near Pearson Airport and major trade corridors, we offer reliable North American coverage.</span>
            </p>
            
            <p className="flex items-start gap-3">
              <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
              <span><strong>Green Thinking</strong>: %30 of our fleet is electric, and we partner with carbon-offset programs to help build a greener future.</span>
            </p>
          </div>
        </div>

        <img
          className="w-full md:w-1/2 lg:w-[45%] h-auto aspect-video md:aspect-auto md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden flex-shrink-0 object-cover"
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop&crop=center"
          alt="Team collaboration and technology"
        />
      </div>
    </section>
  );
};
