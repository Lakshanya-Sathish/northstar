"use client";

import Link from "next/link";
import { Compass } from "lucide-react";

const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
];

export default function Footer() {
    return (
        <footer className="border-t border-[var(--border)] bg-[var(--background)]">
            <div className="mx-auto max-w-7xl px-6 py-16">

                <div className="flex flex-col items-center justify-between gap-10 md:flex-row">

                    {/* Brand */}

                    <div>

                        <Link href="/" className="flex items-center gap-3">

                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--primary)] text-white">
                                <Compass size={20} />
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-[var(--heading)]">
                                    Northstar
                                </h3>

                                <p className="text-sm text-[var(--muted-foreground)]">
                                    AI Career Intelligence
                                </p>
                            </div>

                        </Link>

                        <p className="mt-5 max-w-sm leading-7 text-[var(--muted-foreground)]">
                            Helping students discover meaningful careers through AI-powered
                            assessments, personalized insights, and actionable learning
                            roadmaps.
                        </p>

                    </div>

                    {/* Navigation */}

                    <div className="flex gap-8">
                        {links.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="font-medium text-[var(--muted-foreground)] transition hover:text-[var(--primary)]"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                </div>

                <div className="mt-12 border-t border-[var(--border)] pt-8 text-center text-sm text-[var(--muted-foreground)]">
                    © {new Date().getFullYear()} Northstar. All rights reserved.
                </div>

            </div>
        </footer>
    );
}