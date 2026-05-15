import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Leak Detector – Check If Your Questions Are Public",
  description: "Scan Leetcode, Glassdoor, and GitHub to detect if your company's technical interview questions have been leaked online."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e95549df-bb58-4b5a-b0c5-11fdb6f9e29f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
