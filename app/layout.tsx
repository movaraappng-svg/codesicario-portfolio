import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeSicario | Software Engineer & Product Builder",
  description:
    "Odo Martins Chiemerie — full-stack developer, software engineer and product builder. Ideas into code. Code into products.",
  openGraph: {
    title: "CodeSicario — Ideas into code. Code into products.",
    description: "The engineering portfolio of Odo Martins Chiemerie.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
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
