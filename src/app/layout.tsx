import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AkshLabs — Digital solutions built to last forever",
  description: "Premium, futuristic engineering-driven web development agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased font-sans bg-black text-zinc-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
