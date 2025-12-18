"use client";

import React from "react";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between px-4 py-2 bg-white shadow-sm">
      <div className="flex flex-col gap-0">
        <span className="text-xl font-semibold text-gray-800">
          DOST VI Decision Support System
        </span>
        <span className="mt-1 text-xs text-gray-500">
          SETUP Program Evaluation Platform
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-700 text-white font-semibold text-md">
            MS
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-gray-800 font-medium">Maria Santos</span>
            <span className="text-xs text-gray-500">Admin</span>
          </div>
        </div>
        <button
          className="p-2 rounded-full hover:bg-gray-100 focus:outline-none cursor-pointer"
          aria-label="Log out"
          onClick={() => {
            // logout logic here
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="#EF4444"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 1 }}
          >
            <path d="m16 17l5-5l-5-5m5 5H9m0 9H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          </svg>
        </button>
      </div>
    </header>
  );
}
