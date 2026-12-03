import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abir Maity | Software Engineer & Problem Solver",
  description: "Software Engineer open to full-time SDE roles and part-time freelance work: web applications, scalable backend systems, and practical AI-powered products.",
  openGraph: {
    title: "Abir Maity | Software Engineer & Problem Solver",
    description: "Software engineering, problem solving, full-stack development, and practical AI integrations.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
