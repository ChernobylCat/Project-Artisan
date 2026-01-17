"use client";

import React from "react";
import FlagId from "../FlagId";

const Footer = () => {
  return (
    <footer>
      <p className="xss:text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-9xl">
        Crafting digital experiences since 2024
      </p>
      {/* <div className="p-5 h-[75px] w-full rounded-xl bg-[#F5F5F5]">
        <div className="flex gap-8 lg:gap-32 justify-between">
          <div className="flex items-center gap-2">
            <Image
              src={"/img/logo/Croissant.svg"}
              width={32}
              height={32}
              alt="Croissant"
            />
            <p className="text-black font-semibold text-sm">Project Artisan</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                location.assign(
                  "https://www.linkedin.com/company/project-artisan-64"
                )
              }
              className="bg-black px-5 py-2 rounded-lg text-sm"
            >
              Creator
            </button>
            <LinkedinIcon className="text-black" />
          </div>
        </div>
      </div> */}
      <div className="flex gap-2 items-center justify-start my-4">
        <p className="text-white font-light">
          Made with love from Jakarta, Indonesia{" "}
        </p>
        <FlagId />
      </div>
    </footer>
  );
};

export default Footer;
