import { Geist, Geist_Mono } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import MotionPreferenceProvider from "@/components/providers/MotionPreferenceProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "KHUSM",
  description: "KHUSM software development company.",
  icons: { icon: "/images/Khusm-logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <MotionPreferenceProvider><SmoothScrollProvider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Navbar />
          <div id="main-content" tabIndex={-1}>{children}</div>
          <Footer />
        </SmoothScrollProvider></MotionPreferenceProvider>
      </body>
    </html>
  );
}

