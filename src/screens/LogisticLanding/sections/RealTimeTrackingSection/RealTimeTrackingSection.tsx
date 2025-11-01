import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqData = [
  {
    id: "item-1",
    question: "How do you ensure timely deliveries?",
    answer:
      "We leverage our vast network, advanced technology, and industry expertise to manage and optimize every step of the logistics process, ensuring that your goods arrive on time, every time",
    defaultOpen: true,
  },
  {
    id: "item-2",
    question: "Can I track my shipments?",
    answer:
      "Absolutely. Our real-time tracking tools give you full visibility into the status of your shipments, with proactive updates sent straight to your inbox",
    defaultOpen: true,
  },
  {
    id: "item-3",
    question: "What industries do you specialize in?",
    answer: "We serve multiple industries including e-commerce, automotive, healthcare, manufacturing, and more. Our expertise spans across various sectors with tailored logistics solutions for each industry's unique requirements.",
    defaultOpen: false,
  },
  {
    id: "item-4",
    question: "Do you handle international shipments?",
    answer: "Yes, we provide comprehensive international shipping services with customs clearance, documentation handling, and end-to-end tracking for seamless global logistics management.",
    defaultOpen: false,
  },
];

export const RealTimeTrackingSection = (): JSX.Element => {
  const defaultValue = faqData
    .filter((item) => item.defaultOpen)
    .map((item) => item.id);

  return (
    <section className="flex flex-col items-start gap-2.5 p-5 w-full bg-white">
      <div className="flex flex-col items-center justify-center gap-11 p-[100px] w-full bg-[#fef6ed] rounded-3xl">
        <h2 className="w-full max-w-[709px] [font-family:'Anton',Helvetica] font-normal text-[#373d46] text-[80px] text-center tracking-[0.80px] leading-[90px]">
          Have Questions? We&apos;ve Got Answers
        </h2>

        <Accordion
          type="multiple"
          defaultValue={defaultValue}
          className="flex flex-col w-full max-w-[709px] items-start gap-6"
        >
          {faqData.map((item) => (
            <AccordionItem
              key={item.id}
              value={item.id}
              className="flex min-w-[200px] items-start gap-4 p-6 w-full bg-white border-0 group"
            >
              <div className="flex flex-col items-start gap-3 w-full">
                <AccordionTrigger className="flex items-center justify-between gap-4 w-full hover:no-underline p-0 [&>svg]:hidden">
                  <span className="flex-1 text-left [font-family:'Inter',Helvetica] font-semibold text-[#373d46] text-base md:text-lg lg:text-xl tracking-[-0.25px] leading-tight md:leading-relaxed">
                    {item.question}
                  </span>
                  <div className="relative w-6 h-6 shrink-0 ml-auto flex items-center justify-end">
                    <img
                      className="absolute inset-0 group-data-[state=closed]:opacity-100 group-data-[state=open]:opacity-0 transition-opacity duration-200"
                      alt="Plus icon"
                      src="https://c.animaapp.com/Hwdtuy29/img/icon---line---plus-1.svg"
                    />
                    <img
                      className="absolute inset-0 group-data-[state=open]:opacity-100 group-data-[state=closed]:opacity-0 transition-opacity duration-200"
                      alt="Minus icon"
                      src="https://c.animaapp.com/Hwdtuy29/img/icon---line---minus-1.svg"
                    />
                  </div>
                </AccordionTrigger>

                {item.answer && (
                  <AccordionContent className="[font-family:'Inter',Helvetica] font-normal text-[#686e75] text-sm md:text-base lg:text-lg tracking-tight md:leading-relaxed pb-0">
                    {item.answer}
                  </AccordionContent>
                )}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
