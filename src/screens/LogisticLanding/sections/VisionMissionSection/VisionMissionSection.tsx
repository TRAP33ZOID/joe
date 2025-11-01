import { Card, CardContent } from "../../../../components/ui/card";

export const VisionMissionSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-6 p-4 md:p-6 w-full bg-[#F0F4F8]">
      <Card className="w-full bg-[#2b4552] rounded-3xl overflow-hidden border-0">
        <CardContent className="p-6 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
            {/* Our Vision */}
            <div className="flex flex-col gap-4">
              <h2 className="[font-family:'Anton',Helvetica] font-normal text-white text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight">
                Our Vision
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffffb2] text-lg md:text-xl tracking-[-0.25px] leading-relaxed">
                To be a <strong>people-first, tech-forward leader</strong> in logistics and transportation, where <strong>smart systems, intuitive technology,</strong> and <strong>real partnerships</strong> drive progress and move communities forward.
              </p>
            </div>

            {/* Our Mission */}
            <div className="flex flex-col gap-4">
              <h2 className="[font-family:'Anton',Helvetica] font-normal text-white text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight">
                Our Mission
              </h2>
              <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffffb2] text-lg md:text-xl tracking-[-0.25px] leading-relaxed">
                To make logistics and transportation <strong>simple, smart, safe</strong> and seamless. We combine cutting-edge tools with personalized service to help global shippers and local transit providers solve challenges and build long-term success.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
