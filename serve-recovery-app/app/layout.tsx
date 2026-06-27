import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serve Recovery Analyzer | AI Tennis Performance",
  description:
    "AI-powered serve recovery analysis. Understand why you're late to the next shot and fix it fast.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#060b15] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
