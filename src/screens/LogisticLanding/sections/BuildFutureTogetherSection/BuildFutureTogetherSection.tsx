export const BuildFutureTogetherSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#1e5ba8] py-16 md:py-20 lg:py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          <div className="flex-1">
            <h2 className="[font-family:'Anton',Helvetica] font-normal text-white text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight lg:leading-[90px] mb-6 md:mb-8">
              Let's Build the Future Together
            </h2>

            <div className="[font-family:'Inter',Helvetica] font-normal text-white text-lg md:text-xl tracking-[-0.25px] leading-relaxed space-y-4 mb-8">
              <p className="font-semibold">Looking to:</p>
              <p className="flex items-start gap-3">
                <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
                <span>Improve delivery times?</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
                <span>Optimize your transportation routes?</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
                <span>Streamline operations?</span>
              </p>
              <p className="flex items-start gap-3">
                <span className="text-[#f27500] font-bold text-xl flex-shrink-0">✓</span>
                <span>Launch <strong>e-ticketing</strong> with <strong>user-friendly apps</strong>?</span>
              </p>
              
              <p className="mt-6">We're here for all that and more.</p>
              
              <p className="mt-4">
                From logistics to fleet management, <strong>Joelisa Logistics</strong> provides the tools, systems, and support you need for <strong>effective management</strong> and <strong>smooth daily operations</strong>
              </p>
            </div>

            <div className="bg-gradient-to-r from-[#f27500] to-[#ff6b6b] rounded-2xl px-8 py-6 inline-block">
              <p className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl lg:text-4xl">
                Let's grow together.<br />
                Let's win together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
