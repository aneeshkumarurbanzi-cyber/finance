import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "Urbanzi Finance",
  description: "Finance Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#070c18] text-white">
        <div className="flex min-h-screen">

          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}