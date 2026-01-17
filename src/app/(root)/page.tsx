"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen pb-20 gap-16">
      <main className="flex flex-col gap-3 row-start-2 items-start">
        <p>
          • Halo! we&apos;re Project Artisan{" "}
          <span className="animate-pulse">👋</span>
        </p>
        <h1 className="font-bold mb-12 xss:text-5xl xs:text-6xl md:text-5xl lg:text-7xl xl:text-9xl ">
          A web and Mobile Development in Jakarta, Built to Last
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-6">
          <div className="font-semibold">• Who are we?</div>
          <div>
            <p className="md:indent-36 tracking-tight text-pretty md:text-xl lg:text-2xl xl:text-4xl">
              Established in 2024, we are an independent web and mobile
              development team based in Jakarta. We focus on building meaningful
              relationships, delivering industry-leading solutions, and earning
              recognition for our excellence.
            </p>
          </div>
        </div>

        <div className="flex justify-center w-full mt-32 mb-12 right-0">
          • Meet the Team!
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24">
          <div className="">
            <Image
              src={"/img/peeps/Peeps-1-800px.webp"}
              width={1000}
              height={1000}
              alt="Daffa as Researcher"
            />
            <div className="min-[1815px]:flex justify-between py-3 px-4 border border-white">
              <p>Daffa Nabil Hartono</p>
              <p>Role • Researcher</p>
            </div>
          </div>
          <div>
            <Image
              src={"/img/peeps/Peeps-2-800px.webp"}
              width={1000}
              height={1000}
              alt="Naufal as OnProgress"
            />
            <div className="min-[1815px]:flex justify-between py-3 px-4 border border-white">
              <p>Naufal Abdul Azis</p>
              <p>Role • On Progresser</p>
            </div>
          </div>
          <div>
            <Image
              src={"/img/peeps/Peeps-3-800px.webp"}
              width={1000}
              height={1000}
              alt="Surya as Counter Argue"
            />
            <div className="min-[1815px]:flex justify-between py-3 px-4 border border-white ">
              <p>Suryadiansyah</p>
              <p>Role • Counter Argue</p>
            </div>
          </div>
          <div>
            <Image
              src={"/img/peeps/Peeps-4-800px.webp"}
              width={1000}
              height={1000}
              alt="Hafidz as All Rounded Base"
            />
            <div className="min-[1815px]:flex justify-between py-3 px-4 border border-white">
              <p>Hafidz Kholifatur</p>
              <p>Role • All Rounded Base</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
