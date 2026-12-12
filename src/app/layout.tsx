import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dialhub Technologies | Connect. Communicate. Grow.",
  description:
    "Business communication, IT infrastructure and technology support built around the way you work. Talk to Dialhub Technologies.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
