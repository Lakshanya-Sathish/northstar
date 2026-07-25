"use client";

import { Bell, Search } from "lucide-react";

interface TopbarProps {
    title: string;
}

export default function Topbar({ title }: TopbarProps) {
    return (
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8E3DA] bg-[#F7F4EF]/90 px-12 py-6 backdrop-blur-md">
            {/* Left */}
            <div>
                <p className="text-sm font-medium text-[#72685F]">
                    Welcome back 👋
                </p>

                <h1 className="mt-1 text-3xl font-bold text-[#3D352F]">
                    {title}
                </h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="flex items-center gap-3 rounded-2xl border border-[#E8E3DA] bg-white px-4 py-3 shadow-sm">
                    <Search size={18} className="text-[#72685F]" />

                    <input
                        type="text"
                        placeholder="Search..."
                        className="bg-transparent outline-none placeholder:text-[#72685F]"
                    />
                </div>

                {/* Notification */}
                <button className="rounded-2xl border border-[#E8E3DA] bg-white p-3 shadow-sm transition hover:scale-105">
                    <Bell size={20} className="text-[#72685F]" />
                </button>

                {/* User */}
                <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6E2F45] text-lg font-semibold text-white shadow-sm transition hover:scale-105">
                    L
                </button>
            </div>
        </header>
    );
}