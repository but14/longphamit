import "./styles/globals.css";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Inter } from "next/font/google";
import Script from "next/script";

// Định nghĩa font chữ
const inter = Inter({ 
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: "Phạm Nguyễn Hoàng Long — Software Engineer",
  description: "Portfolio cá nhân | Software Engineer | Dự án & Nghiên cứu",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Phạm Nguyễn Hoàng Long — Software Engineer",
    description: "Portfolio cá nhân | Software Engineer | Dự án & Nghiên cứu",
    type: "website",
    images: ['/images/og-image.jpg'],
  },
  twitter: {
    card: "summary_large_image",
    title: "Phạm Nguyễn Hoàng Long — Software Engineer",
    description: "Portfolio cá nhân | Software Engineer | Dự án & Nghiên cứu",
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: '/images/icon.png',
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="bg-[#050605] text-[#EDEDEF] selection:bg-[#10B981]/30 selection:text-white">
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050605]">
          {/* Base radial gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#062010_0%,#050605_60%,#020302_100%)]" />

          {/* Grid overlay */}
          <div className="absolute inset-0 grid-overlay" />

          {/* Floating Blobs (Atmospheric Ambient Lights) */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#10B981]/12 rounded-full blur-[150px] animate-blob-1 pointer-events-none" />
          <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-[#047857]/6 rounded-full blur-[120px] animate-blob-2 pointer-events-none" />
          <div className="absolute top-2/3 -right-40 w-[500px] h-[500px] bg-[#059669]/5 rounded-full blur-[100px] animate-blob-3 pointer-events-none" />

          {/* Noise Texture */}
          <div className="absolute inset-0 noise-overlay opacity-[0.8] pointer-events-none" />
        </div>

        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="w-full max-w-[1750px] mx-auto px-4 py-6 md:py-10 flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </LanguageProvider>
        
        {/* Scroll to top button - will be implemented with JS */}
        <div id="scroll-to-top" className="fixed bottom-6 right-6 p-2 rounded-full bg-neutral-800/80 backdrop-blur-sm border border-neutral-700 shadow-lg cursor-pointer opacity-0 invisible transition-all duration-300 hover:bg-neutral-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-300">
            <path d="m18 15-6-6-6 6"/>
          </svg>
        </div>

        {/* Add scroll behavior script */}
        <script dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('DOMContentLoaded', function() {
              const scrollBtn = document.getElementById('scroll-to-top');
              
              window.addEventListener('scroll', function() {
                if (window.scrollY > 300) {
                  scrollBtn.classList.remove('opacity-0', 'invisible');
                  scrollBtn.classList.add('opacity-100', 'visible');
                } else {
                  scrollBtn.classList.add('opacity-0', 'invisible');
                  scrollBtn.classList.remove('opacity-100', 'visible');
                }
              });
              
              scrollBtn.addEventListener('click', function() {
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                });
              });
            });
          `
        }} />

        {/* Import custom effects script */}
        <Script src="/js/effects.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}