import { Card, CardContent } from "../../../../components/ui/card";

export const VisionSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start gap-6 p-4 md:p-6 w-full bg-[#f8f9fa]">
      <Card className="w-full bg-[#2b4552] rounded-3xl overflow-hidden border-0">
        <CardContent className="flex flex-col items-center pt-0 pb-5 px-0 p-0">
          <div className="flex flex-col lg:flex-row w-full max-w-7xl items-start lg:items-end justify-between p-6 md:p-12 gap-8">
            <h2 className="w-full max-w-2xl mt-0 [font-family:'Anton',Helvetica] font-normal text-white text-3xl md:text-4xl lg:text-5xl tracking-[0.80px] leading-tight lg:leading-[90px]">
              Our Vision
            </h2>

            <div className="flex w-full max-w-md items-center justify-center gap-2.5 pt-0 pb-1 px-0">
              <p className="flex-1 mt-0 [font-family:'Inter',Helvetica] font-normal text-[#ffffffb2] text-lg md:text-xl tracking-[-0.25px] leading-relaxed">
                To be a <strong>people-first, tech-forward leader</strong> in logistics and transportation, where <strong>smart systems, intuitive technology,</strong> and <strong>real partnerships</strong> drive progress and move communities forward.
              </p>
            </div>
          </div>

          <div className="relative w-full max-w-6xl h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden mx-auto">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=800&fit=crop&crop=center"
              alt="Logistics and transportation vision"
            />
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
