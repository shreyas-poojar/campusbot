import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusBot — Your College Buddy",
  description: "A rule-based chatbot for college students. Academic help, campus life, forms, and jokes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
