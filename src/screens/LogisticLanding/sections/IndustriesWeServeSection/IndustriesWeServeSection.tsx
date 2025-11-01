export const IndustriesWeServeSection = (): JSX.Element => {
  const industries = [
    { name: "Retail & E-Commerce", icon: "🛒" },
    { name: "Manufacturing", icon: "🏭" },
    { name: "Automotive", icon: "⚙️" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Renewable Energy", icon: "🌱" },
    { name: "Private Transportation", icon: "🚌" },
    { name: "School Boards", icon: "🎓" },
    { name: "Shuttle Services", icon: "🚐" },
    { name: "Charter Bus Operators", icon: "🚍" },
  ];

  return (
    <section className="relative w-full bg-[#1e5ba8] py-16 md:py-20 lg:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="[font-family:'Anton',Helvetica] font-normal text-white text-4xl md:text-5xl lg:text-6xl tracking-[0.80px] leading-tight">
            Industries We Serve
          </h2>
        </div>

        {/* Industries Grid */}
        <div className="bg-white rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            {industries.map((industry, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-4">
                <div className="text-5xl md:text-6xl">{industry.icon}</div>
                <h3 className="[font-family:'Inter',Helvetica] font-semibold text-[#373d46] text-lg md:text-xl">
                  {industry.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
