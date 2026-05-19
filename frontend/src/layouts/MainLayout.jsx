import React from "react";
import Navbar from "../components/Navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0a192f]">
      <Navbar />
      <main className="pt-24">{children}</main>
    </div>
  );
};

export default MainLayout;
