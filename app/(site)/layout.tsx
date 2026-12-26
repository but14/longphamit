import type { ReactNode } from "react";
import JournalShell from "@/components/JournalShell";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import { getPortfolio } from "@/sanity/portfolio";

export const revalidate = 60;

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const portfolio = await getPortfolio();
  return <PortfolioProvider value={portfolio}><JournalShell>{children}</JournalShell></PortfolioProvider>;
}
