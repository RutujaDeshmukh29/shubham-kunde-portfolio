import type { Metadata } from "next";
import { Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const PAGE_TITLE = "Shubham D. Kunde — Freelance Python, Automation & Web App Developer";
const PAGE_DESCRIPTION =
  "Shubham D. Kunde — B.Tech CSE student | Diploma in AI/ML. Freelance Python developer offering data cleaning and dashboards, Python automation, Django web apps, and Firebase apps.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shubham-kunde-portfolio.vercel.app"),
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Shubham D. Kunde",
    "Shubham Kunde",
    "freelance Python developer",
    "data cleaning and dashboards",
    "Python automation",
    "Django web apps",
    "Firebase apps",
    "B.Tech CSE Navi Mumbai",
    "AgroBot IJARCCE",
  ],
  authors: [{ name: "Shubham D. Kunde", url: "https://github.com/skpatil9022" }],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/Shubham_kunde_photo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${firaCode.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
