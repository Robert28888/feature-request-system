import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feature Request System",
  description: "Collect, prioritize, and track feature requests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
