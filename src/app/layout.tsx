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

export const metadata: Metadata = {
  title: "Shubham Kunde — AI/ML Developer & Cyber Security Practitioner",
  description: "Official developer portfolio and research publication showcase of Shubham Kunde. AI & ML Specialist, Cyber Security practitioner, and Python developer.",
  keywords: [
    "Shubham Kunde",
    "Shubham Kunde Portfolio",
    "AI ML Developer Nashik",
    "K K Wagh Polytechnic",
    "AgroBot Research Paper",
    "Cyber Security Intern",
    "Python Developer",
  ],
  authors: [{ name: "Shubham Kunde", url: "https://github.com/skpatil9022" }],
  openGraph: {
    title: "Shubham Kunde — AI & Cyber Security Developer",
    description: "Interactive AI Developer Portfolio & Research Showcase for Shubham Kunde",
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
