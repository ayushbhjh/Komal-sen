import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL("https://komalsen.com"),
  title: "Komal Sen | Strategic HR Leader & Founder",
  description:
    "Executive portfolio of Komal Sen - Deputy Head HR, founder, and leadership strategist driving talent and social impact at scale.",
  keywords: [
    "Komal Sen",
    "HR Leader",
    "Talent Strategy",
    "Employer Branding",
    "Leadership Development",
    "ICICI Foundation",
  ],
  openGraph: {
    title: "Komal Sen | Building People, Powering Impact",
    description:
      "Strategic HR leadership, startup mentorship, and social impact transformation across BFSI, retail, and development sectors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
