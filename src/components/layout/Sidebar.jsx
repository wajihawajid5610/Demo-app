"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Table,
  User,
  LogOut,
} from "lucide-react";

import Logo from "./Logo";

const menus = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Add Record",
    href: "/dashboard/form",
    icon: FileText,
  },
  {
    title: "View Records",
    href: "/dashboard/records",
    icon: Table,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r min-h-screen p-6">
      <Logo />

      <nav className="mt-10 space-y-3">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <Link
              key={menu.title}
              href={menu.href}
              className="
              flex items-center gap-3
              px-4 py-3
              rounded-xl
              hover:bg-blue-50
              hover:text-blue-600
              transition
              "
            >
              <Icon size={20} />
              {menu.title}
            </Link>
          );
        })}
      </nav>

      <button
        className="
        mt-20
        w-full
        flex items-center gap-3
        px-4 py-3
        rounded-xl
        text-red-600
        hover:bg-red-50
        "
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}