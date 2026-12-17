import { Geist, Geist_Mono, Pixelify_Sans, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pixelifySans = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});


export const metadata = {
  title: "NATSU-PORTFOLIO",
  description: "A portfolio of a full-stack developer named Natsu",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pixelifySans.className} ${poppins.variable} h-full antialiased scrollbar-gutter-stable`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <ToastProvider/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
