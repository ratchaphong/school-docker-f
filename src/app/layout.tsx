import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import "./globals.css";
import EnvironmentInfo from "@/components/EnvironmentInfo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-sans-thai",
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${
    process.env.NEXT_PUBLIC_APP_NAME || "ระบบรายงานผลการเรียน"
  } | Student Performance Report`,
  description:
    "ระบบรายงานผลการเรียนของนักเรียน - Student Performance Report System",
  keywords: [
    "รายงานผลการเรียน",
    "นักเรียน",
    "การศึกษา",
    "performance report",
    "student",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Environment logging - show in both dev and prod
  const envInfo = {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV,
    BUILD_TIME: new Date().toISOString(),
    // ENV_FILE:
    //   process.env.NODE_ENV === "development"
    //     ? ".env.development"
    //     : ".env.production",
  };

  // Always log in development
  if (process.env.NODE_ENV === "development") {
    console.log("🌍 Environment Info:", envInfo);
  }

  // For production, we'll show it in the page instead
  if (process.env.NODE_ENV === "production") {
    // Add to window object so we can access it in browser
    if (typeof window !== "undefined") {
      (window as Window & { __ENV_INFO__?: typeof envInfo }).__ENV_INFO__ =
        envInfo;
    }
  }

  return (
    <html lang="th">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexSansThai.variable} antialiased`}
      >
        {children}
        <EnvironmentInfo />
      </body>
    </html>
  );
}
