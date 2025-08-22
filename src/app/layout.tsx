import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Kripasaran Buddhist Mission — Darjeeling",
  description: "Safe home, education, and upliftment for children in the Himalayas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-white text-gray-800`}>
        <header className="border-b bg-white/90 backdrop-blur sticky top-0 z-20">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <a href="/" className="text-lg font-bold text-green-800">
              <span className="font-serif">Kripasaran</span> Buddhist Mission
            </a>
            <nav className="flex gap-5 text-sm">
              <a href="/about" className="hover:underline">About</a>
              <a href="/programs" className="hover:underline">Programs</a>
              <a href="/gallery" className="hover:underline">Gallery</a>
              <a href="/donate" className="hover:underline">Donate</a>
              <a href="/contact" className="hover:underline">Contact</a>
              <a href="/login" className="px-3 py-1 rounded bg-green-700 text-white hover:bg-green-800">Login</a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-16 border-t">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Kripasaran Buddhist Mission, Darjeeling.</p>
            <div className="flex gap-6">
              <a href="https://darjeelingchildrenstrust.org.uk/welcome/" target="_blank" className="hover:underline">Darjeeling Children’s Trust</a>
              <a href="https://www.globalgiving.org/donate/81390/darjeeling-childrens-trust/" target="_blank" className="hover:underline">GlobalGiving</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
