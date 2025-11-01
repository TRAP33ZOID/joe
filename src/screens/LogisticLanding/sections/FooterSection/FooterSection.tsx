import React from "react";
import { Instagram, Facebook, Linkedin, Twitter } from "lucide-react";

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-start gap-4 md:gap-2.5 pt-0 pb-4 md:pb-5 px-4 md:px-5 w-full bg-white">
      <div className="flex flex-col items-start gap-8 md:gap-10 pt-12 md:pt-16 pb-8 md:pb-12 px-6 md:px-12 w-full bg-[#203544] rounded-3xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-start justify-between w-full gap-8 md:gap-12 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex flex-col items-start gap-4 md:gap-6 max-w-md">
            <img
              className="w-64 md:w-80 h-auto"
              alt="Joelisa Logistics Logo"
              src="/logo1.png"
            />
          </div>

          {/* Stay in Touch */}
          <div className="flex flex-col items-start gap-4 md:gap-6 flex-1 max-w-xl">
            <h3 className="[font-family:'Anton',Helvetica] font-normal text-white text-2xl md:text-3xl lg:text-4xl tracking-[0.80px] leading-tight">
              Stay in Touch
            </h3>
            
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm md:text-base tracking-[-0.25px] leading-relaxed">
              Subscribe us & receive our latest news & articles
            </p>

            <div className="flex flex-col md:flex-row items-stretch gap-3 w-full">
              <input
                type="email"
                placeholder="Email Address.."
                className="flex-1 px-5 py-3 bg-white/5 border border-[#5a636f] rounded-lg [font-family:'Inter',Helvetica] font-normal text-white text-sm md:text-base placeholder:text-[#9da4ad] focus:outline-none focus:border-white/30"
              />
              <button className="px-8 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-lg [font-family:'Inter',Helvetica] font-semibold text-sm md:text-base tracking-[-0.25px] transition-colors whitespace-nowrap">
                Subscribe Now
              </button>
            </div>

            <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm md:text-base tracking-[-0.25px] leading-relaxed mt-2">
              Our local reach and expertise ensures that your goods are transported safely, on time.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/10 pt-6">
          <p className="[font-family:'Inter',Helvetica] font-normal text-[#c6c8cb] text-sm tracking-[-0.25px] text-center">
            Copyright ©2024 Joelisa Logistics. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
