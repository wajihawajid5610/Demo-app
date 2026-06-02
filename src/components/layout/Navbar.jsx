"use client";

import { Bell } from "lucide-react";

export default function Navbar() {
  return (
    <header
      className="
      bg-white
      border-b
      px-8
      py-4
      flex
      items-center
      justify-between
      "
    >
      <input
        placeholder="Search..."
        className="
        border
        rounded-xl
        px-4
        py-2
        w-80
        outline-none
        focus:ring-2
        focus:ring-blue-500
        "
      />

      <div className="flex items-center gap-5">
        <Bell />

        <div className="w-10 h-10 rounded-full bg-blue-600"></div>
      </div>
    </header>
  );
}