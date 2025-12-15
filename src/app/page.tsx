"use client";

import { UploadPage } from "../pages/upload-page";
import Sidebar from "../components/ui/sidebar";
import Header from "../components/ui/header";
import React, { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("dashboard");

  const handleNavigate = (target: string) => {
    setPage(target);
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Sidebar onNavigate={handleNavigate} activePage={page} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center w-full">
          {page === "upload" && <UploadPage onNavigate={handleNavigate} />}
          {/* Add other page renders here as needed */}
        </main>
      </div>
    </div>
  );
}
