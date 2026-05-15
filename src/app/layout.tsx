import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Urban Planning: Agentic What-If Impact Simulator",
  description: "Advanced urban planning simulation platform for city planners and smart city researchers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html
        lang="en"
        className={`${outfit.variable} dark h-full antialiased`}
      >
        <body className="min-h-full flex flex-col font-sans bg-background relative overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-100">
          <div className="fixed inset-0 z-[-1] pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/10 via-[#070f1e] to-[#040810]" />
          <TooltipProvider>{children}</TooltipProvider>
        </body>
      </html>
  );
}
