import type { Metadata } from "next";
import { Barlow_Condensed, Work_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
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
      className={`${barlowCondensed.variable} ${workSans.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full flex flex-col bg-paper text-ink">
        {/* Duotone photo filter (navy shadows → orange highlights) — see .duotone-photo in globals.css */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="tsk-duotone" color-interpolation-filters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.004 0.996" />
              <feFuncG type="table" tableValues="0 0.6" />
              <feFuncB type="table" tableValues="0.4 0" />
            </feComponentTransfer>
          </filter>
        </svg>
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
