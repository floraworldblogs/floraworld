import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FloraWorld | Gardening Tips & Plant Care",
    template: "%s | FloraWorld",
  },
  description:
    "Expert gardening advice, indoor plant care, flower growing tips and seasonal gardening guides.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        {children}
      </body>
    </html>
  );
}