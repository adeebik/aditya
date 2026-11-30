import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pranav Bakshi | HR Operations, Recruitment & Analytics Portfolio",
  description:
    "Portfolio of Pranav Bakshi — MBA candidate at Lovely Professional University, BBA graduate from Kristu Jayanti College, and former Business Development Intern & Team Leader at InternzValley skilled in HR operations, recruitment sourcing, MS Excel, Power BI, and Tableau.",
  authors: [
    {
      name: "Pranav Bakshi",
      url: "https://www.linkedin.com/in/pranav-bakshi-8a260027b",
    },
  ],
  keywords: [
    "Pranav Bakshi",
    "HR Intern",
    "HR Operations",
    "Employee Engagement",
    "Recruitment Sourcing",
    "Power BI",
    "MS Excel",
    "Tableau",
    "Lovely Professional University",
    "Kristu Jayanti College",
    "Bangalore",
  ],
  openGraph: {
    title: "Pranav Bakshi | HR Operations, Recruitment & Analytics Portfolio",
    description:
      "MBA candidate seeking HR Intern roles — combining recruitment sourcing, team leadership, Excel reporting, and Power BI analytics.",
    url: "https://www.linkedin.com/in/pranav-bakshi-8a260027b",
    siteName: "Pranav Bakshi Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
