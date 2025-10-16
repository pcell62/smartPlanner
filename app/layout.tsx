import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Task Planner - AI-Powered Goal Breakdown",
  description: "Break down your goals into actionable tasks with timelines using AI reasoning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}

