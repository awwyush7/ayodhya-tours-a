import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayodhya Heritage Tours | Local Guide for Ram Mandir & Saryu Aarti",
  description: "Experience the spiritual heart of Ayodhya with a local guide. Affordable tour packages for Ram Mandir, Hanuman Garhi, and Saryu River darshan.",
  keywords: ["Ayodhya tour guide", "Ram Mandir darshan package", "Ayodhya local guide", "Saryu Aarti time"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}