"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Portfolio } from "@/data/portfolio";

const PortfolioContext = createContext<Portfolio | null>(null);

export function PortfolioProvider({ value, children }: { value: Portfolio; children: ReactNode }) {
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const content = useContext(PortfolioContext);
  if (!content) throw new Error("PortfolioProvider is missing");
  return content;
}
