import type { Metadata } from "next";
import {
  Abhaya_Libre,
  Afacad,
  Capriola,
} from "next/font/google";
import "./globals.css";

const abhayaLibre = Abhaya_Libre({
  variable: "--font-abhaya",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const afacad = Afacad({
  variable: "--font-afacad",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const capriola = Capriola({
  variable: "--font-capriola",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Suryashakti Energies | Solar Solutions",
  description:
    "Smarter Heating, Greener Living — Advanced Solar Water Heating, PV Systems, Street Lights and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${abhayaLibre.variable} ${afacad.variable} ${capriola.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white font-afacad text-[#171717] antialiased">
        {children}
      </body>
    </html>
  );
}
