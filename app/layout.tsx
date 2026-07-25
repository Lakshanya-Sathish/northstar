import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northstar",
  description: "Career assessment and guidance platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
