export interface MarketEvent {
  date: string;
  title: string;
  category: "MACRO" | "OPEX" | "AUCTION" | "LIQUIDITY";
  impact: string;
}

export const marketEvents: MarketEvent[] = [
  {
    date: "17 Dec",
    title: "ECB & BoE Rate Decisions",
    category: "MACRO",
    impact: "EUR & GBP yield curve repricing, volatility expansion across major pairs.",
  },
  {
    date: "18 Dec",
    title: "BoJ Rate Decision & Quadruple Witching",
    category: "OPEX",
    impact: "JPY carry-trade flows combined with quarterly equity/index options expiration.",
  },
  {
    date: "24–25 Dec",
    title: "Major Market Holidays (US / EU / UK)",
    category: "LIQUIDITY",
    impact: "Thin order books, widened spreads, elevated slippage risk.",
  },
  {
    date: "31 Dec",
    title: "Quarter-End & Year-End Rebalancing",
    category: "LIQUIDITY",
    impact: "Institutional portfolio fixing flows and window dressing into London/NY close.",
  },
];
