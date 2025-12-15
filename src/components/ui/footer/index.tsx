import { Typography } from "@/components/shared/typography";
import { Icon } from "@iconify/react";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black max-width-container px-4 sm:px-6 lg:px-10">
    <div className="flex flex-col items-center justify-center w-full">
      {/* Main Title */}
      <div className="py-10 sm:py-14 md:py-16">
        <Typography
          size={"h1"}
          as={"h1"}
          className="text-white text-center text-3xl sm:text-4xl md:text-5xl font-eurostile"
        >
          Stay Connected
        </Typography>
      </div>

      {/* Divider Line */}
      <div className="w-full max-width-section h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent" />

      {/* Contact Information Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3  gap-8 sm:gap-12 md:gap-0 w-full max-w-6xl justify-center items-start py-8 text-center">
        {/* Contact */}
        <div className="flex flex-col items-center gap-2">
          <Icon
            icon="ph:phone-fill"
            className="text-white text-5xl sm:text-6xl"
          />
          <Typography
            size={"h3"}
            as={"h3"}
            className="font-eurostile text-white text-xl sm:text-2xl"
          >
            Contact
          </Typography>
          <Typography
            size={"xl"}
            as={"p"}
            className="text-gray text-base sm:text-lg"
          >
              <a href="tel:+92 306 9470169" className="hover:text-orange">
            +92 306 9470169
            </a>
          </Typography>
        </div>

        {/* Location */}
        <div className="flex flex-col  items-center gap-2">
        <Icon
          icon="mdi:location"
          className="text-white text-5xl sm:text-6xl"
        />
        <Typography
          size={"h3"}
          as={"h3"}
          className="font-eurostile text-white text-xl sm:text-2xl"
        >
          Location
        </Typography>
        <Typography
          size={"xl"}
          as={"p"}
          className="text-gray leading-relaxed"
        >
          102-Y Block, DHA Phase 3, Lahore 
         
        </Typography>
        <Typography
          size={"xl"}
          as={"p"}
          className="text-gray leading-relaxed"
        >
  Sharjah Research & Technology Innovation Park Zone (SRTI) Sharjah, United Arab Emirates
         
        </Typography>
        <Typography
          size={"xl"}
          as={"p"}
          className="text-gray  leading-relaxed"
        >
          30 N Gould St Ste R Sheridan, WY 82801, USA
         
        </Typography>
      </div>

          {/* Email Address */}
          <div className="flex flex-col  items-center gap-2">
          <Icon
            icon="material-symbols:mail"
            className="text-white text-5xl sm:text-6xl"
          />
          <Typography
            size={"h3"}
            as={"h3"}
            className="font-eurostile text-white text-xl sm:text-2xl"
          >
            Email Address
          </Typography>
          <Typography
            size={"xl"}
            as={"p"}
            className="text-gray text-base sm:text-lg break-words"
          >
            <a href="mailto:info@codeencoders.com" className="hover:text-orange">
            info@codeencoders.com
            </a>
          </Typography>
        </div>
      </div>

      {/* Divider Line */}
      <div className="w-full max-width-section h-[2px] bg-gradient-to-r from-transparent via-gray-400 to-transparent" />

      {/* Bottom Section */}
      <div className="flex flex-col items-center justify-center w-full max-w-5xl gap-2 pt-6 pb-8">
        {/* Copyright */}
        <Typography size={"sm"} as={"p"} className="text-gray">
          © 2025 CodeEncoders. All rights reserved.
        </Typography>

        {/* Social Media Icons */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/codeencoders"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center"
          >
            <Icon
              icon="ic:baseline-facebook"
              className="text-2xl text-white"
            />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/90845054/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center"
          >
            <Icon icon="mdi:linkedin" className="text-2xl text-white" />
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/codeencoders"
            target="black"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center"
          >
            <Icon icon="mdi:instagram" className="text-2xl text-white" />
          </a>
        </div>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
