import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header className="flex items-center justify-between gap-3 mb-24">
      <Link href={"/"} className="flex items-center gap-3">
        <Image
          src={"/img/logo/pa.png"}
          width={60}
          height={60}
          alt="project artisan logo"
        />
        <p>Project Artisan</p>
      </Link>
      <div>
        <Link
          className="bg-white text-black px-8 py-3 rounded-full"
          href={"/contact-us"}
        >
          Contact us
        </Link>
      </div>
    </header>
  );
};

export default Header;
