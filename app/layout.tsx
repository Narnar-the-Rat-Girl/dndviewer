import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "DND Info Viewer",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex flex-col h-dvh">
        <AuthProvider>
        <Navbar/>
        {children}
        </AuthProvider>
        </body>
    </html>
  );
}
