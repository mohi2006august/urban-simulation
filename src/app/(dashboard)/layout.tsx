import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#070f1e] relative">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 pl-16 md:pl-64 transition-all duration-300">
        <Navbar />
        <main className="flex-1 p-3 md:p-5 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
