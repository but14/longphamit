import "./styles/globals.css";
import "./styles/journal.css";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata = {
  title: "Phạm Nguyễn Hoàng Long — Software Engineer",
  description: "Portfolio cá nhân | Software Engineer | Dự án và nghiên cứu",
  openGraph: {
    title: "Phạm Nguyễn Hoàng Long — Software Engineer",
    description: "Portfolio cá nhân | Software Engineer | Dự án và nghiên cứu",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Phạm Nguyễn Hoàng Long — Software Engineer",
    description: "Portfolio cá nhân | Software Engineer | Dự án và nghiên cứu",
  },
  icons: { icon: "/images/icon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
