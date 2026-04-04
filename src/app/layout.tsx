import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "icloudy",
  description: "A premium minimal landing page with an island style navbar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Navbar />
        {children}
        
        {/* Floating Actions */}
        <div style={{ position: "fixed", bottom: "2rem", right: "2rem", display: "flex", flexDirection: "column", gap: "1rem", zIndex: 100 }}>
          <a href="#home" style={{ 
            width: "40px", 
            height: "40px", 
            borderRadius: "50%", 
            background: "#1e0050", 
            color: "white", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }} aria-label="Back to Top">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
          </a>
          <div style={{ 
            width: "50px", 
            height: "50px", 
            borderRadius: "50%", 
            background: "white", 
            padding: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <div style={{ fontSize: "0.6rem", fontWeight: 900, color: "red", textAlign: "center", lineHeight: 1 }}>
              ☁️<br/>icloudy
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
