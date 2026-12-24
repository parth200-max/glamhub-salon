import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "@/styles/globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GlamHub Salon — Hair, Beauty & Grooming in GTB Nagar, Mumbai",
  description:
    "Discover personalised hair, beauty and grooming experiences at GlamHub Salon in GTB Nagar, Sion, Mumbai. Explore services and plan your appointment.",
  openGraph: {
    title: "GlamHub Salon — Your Style. Your Glam.",
    description:
      "Discover personalised hair, beauty and grooming experiences at GlamHub Salon in GTB Nagar, Mumbai.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#14110f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body>
        <div className="film-grain-overlay" aria-hidden="true" />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
