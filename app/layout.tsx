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
    "Portfolio of Aditya Kumar — MBA candidate (LPU '28), BBA graduate (Kristu Jayanti College), and former Executive in Cargo Operations at IndiGo (2 years). Skilled in stakeholder outreach, Excel KPI reporting, customer feedback analysis, and cross-functional execution.",
  authors: [
    {
      name: "Aditya Kumar",
      url: "https://www.linkedin.com/in/adityakumar1205",
    },
  ],
  keywords: [
    "Aditya Kumar",
    "Growth and Marketing",
    "Operations Executive",
    "IndiGo Cargo Operations",
    "Excel Reporting",
    "Stakeholder Outreach",
    "Customer Feedback Analysis",
    "Lovely Professional University",
    "Kristu Jayanti College",
    "Delhi",
  ],
  openGraph: {
    title: "Aditya Kumar | Growth, Marketing & Operations Portfolio",
    description:
      "MBA candidate with 2 years of high-volume client & vendor operations experience at IndiGo — bringing data-driven Excel reporting and stakeholder execution to growth and marketing.",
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
