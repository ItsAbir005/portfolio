import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abir Maity | Freelance Full-Stack Developer",
  description: "Freelance Full-Stack Developer building AI-powered applications, SaaS platforms, e-commerce products and backend systems.",
  openGraph: {
    title: "Abir Maity | Freelance Full-Stack Developer",
    description: "AI applications, SaaS, e-commerce and full-stack product development.",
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
