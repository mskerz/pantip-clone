import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { cookies } from "next/headers";

import {   Noto_Sans_Thai ,Poppins } from "next/font/google";
import "./globals.css";
import ClientLayoutWrapper from "@/components/wrapper/client";

export const noto_sans_thai = Noto_Sans_Thai({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-thai",
});
export const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
})


export const metadata: Metadata = {
  title: "Pantip Clone - Learn, Share & Fun",
  description: "A clone of the popular Thai discussion website Pantip.",
  icons: {
    icon: "/logo/fav-icon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <html lang="en">
      <body className={`${noto_sans_thai.className} antialiased`}>
        <ClientLayoutWrapper sidebarDefaultOpen={defaultOpen}>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
