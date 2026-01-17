import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import React from "react";
import "../globals.css";

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="xss:p-4 sm:p-20 bg-[#0a0a0a] text-[#ededed]">
      <Header />
      {children}
      <Footer />
    </main>
  );
};

export default RootLayout;
