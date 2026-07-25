"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Brain,
  Compass,
  Map,
  LayoutDashboard,
  User,
} from "lucide-react";

const menuItems = [
  {
    title: "AI Assessment",
    href: "/assessment",
    icon: Brain,
  },
  {
    title: "Career Matches",
    href: "/results",
    icon: Compass,
  },
  {
    title: "Roadmap",
    href: "/roadmap",
    icon: Map,
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-white border-r border-[#E8E3DA] flex flex-col justify-between">

      {/* Top */}
      <div>

        {/* Logo */}
        <div className="px-8 pt-10 pb-12">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6E2F45] text-white text-xl font-bold shadow-sm">
              ✦
            </div>

            <div>

              <h1 className="font-heading text-2xl font-bold text-[#3D352F]">
                Northstar
              </h1>

              <p className="text-sm text-[#72685F]">
                Your path. Clarified.
              </p>

            </div>

          </div>

        </div>

        {/* Navigation */}
        <nav className="px-4 space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center gap-4 rounded-2xl px-5 py-4 transition-all duration-200
                ${
                  active
                    ? "bg-[#F7F4EF] text-[#6E2F45] shadow-sm"
                    : "text-[#72685F] hover:bg-[#F7F4EF]"
                }`}
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.title}
                </span>

              </Link>
            );
          })}

        </nav>

      </div>

      {/* Bottom Card */}
      <div className="m-6 rounded-3xl bg-[#F7F4EF] p-6">

        <h3 className="font-semibold text-[#3D352F]">
          Need help?
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#72685F]">
          Northstar AI is here to guide your career journey.
        </p>

        <button
          className="mt-5 w-full rounded-xl bg-[#6E2F45] py-3 text-white transition hover:bg-[#5A2638]"
        >
          Chat with AI
        </button>

      </div>

    </aside>
  );
}