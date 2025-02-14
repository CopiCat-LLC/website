import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "CopiCat Offical Site",
  description: "A very professional website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        {children}
      </body>
    </html>
  );
}
