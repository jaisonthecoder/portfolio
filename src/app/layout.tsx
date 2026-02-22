import type { Metadata } from "next";
import "./globals.css";
import ProfileDock from "@/components/ProfileDock";
import NavFlyout from "@/components/NavFlyout";

export const metadata: Metadata = {
  title: "Jaison Joseph | Full-Stack Developer",
  description:
    "Designer → Frontend → Full-Stack. Ships full-stack products end-to-end with React, Angular, Node.js, Next.js, NestJS, MongoDB, PostgreSQL. Abu Dhabi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen font-sans bg-[#0a0a0f] text-slate-200">
        <ProfileDock />
        <NavFlyout />
        {/* Main: offset left for profile dock; right flyout overlays so no pr needed */}
        <main className="min-h-screen pt-14 xl:pt-0 pl-0 xl:pl-[216px] pr-0 xl:pr-12">
          {children}
        </main>
      </body>
    </html>
  );
}
