import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aditya Kumar | Growth, Marketing & Operations Portfolio",
  description:
    "Portfolio of Aditya Kumar — MBA candidate at Lovely Professional University (Class of 2028), Growth Intern at A4G Impact Collaborative, Co-Founder of TOT'EM, and former Executive in Cargo Operations at IndiGo (2 years). Skilled in stakeholder outreach, Excel-based reporting, and cross-functional execution.",
  authors: [
    {
      name: "Aditya Kumar",
      url: "https://www.linkedin.com/in/adityakumar1205",
    },
  ],
  keywords: [
    "Aditya Kumar",
    "Growth Intern",
    "A4G Impact Collaborative",
    "TOT'EM",
    "Growth and Marketing",
    "Operations Executive",
    "IndiGo Cargo Operations",
    "Excel Reporting",
    "Stakeholder Outreach",
    "Lovely Professional University",
    "Kristu Jayanti College",
    "Phagwara",
  ],
  openGraph: {
    title: "Aditya Kumar | Growth, Marketing & Operations Portfolio",
    description:
      "MBA candidate (LPU '28), Growth Intern at A4G Impact Collaborative, Co-Founder of TOT'EM, and 2 years at IndiGo Cargo Operations.",
    url: "https://www.linkedin.com/in/adityakumar1205",
    siteName: "Aditya Kumar Portfolio",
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
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
