import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "TSK Services Limited | Supply, Shipping & Inspection",
    template: "%s | TSK Services Limited",
  },
  description:
    "TSK Services Limited is Ghana's one-stop integrated supply, shipping and inspection partner for the maritime, oil & gas, mining and industrial sectors. From sea to site, one partner.",
  metadataBase: new URL("https://tskservices.org.gh"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col bg-paper text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
