export interface MarketEvent {
  date: string;
  title: string;
  impact: string;
}

export const marketEvents: MarketEvent[] = [
  {
    date: "Dec 17",
    title: "ECB & BoE Rate Decisions",
    impact:
      "Immediate repricing of EUR and GBP yield curves. Expect liquidity withdrawal ahead of the release, followed by spread expansion and directional repricing across major FX pairs and European indices.",
  },
  {
    date: "Dec 18",
    title: "BoJ Rate Decision & Quadruple Witching",
    impact:
      "JPY carry-trade repricing coincides with quarterly stock/index options and futures expiration. During the session, dealer hedging often pins price near major strike levels; once contracts expire, gamma unpinning frequently triggers sharp directional moves in the following sessions.",
  },
  {
    date: "Dec 24–25",
    title: "Major Market Holidays (US / EU / UK)",
    impact:
      "Institutional desks are closed. Order books thin out significantly, causing wider spreads, erratic price gaps on low volume, and elevated slippage risk.",
  },
  {
    date: "Dec 31",
    title: "Quarter-End & Year-End Rebalancing",
    impact:
      "Mechanical portfolio fixing by pension funds and asset managers into the London and NY close. Flows are driven by allocation targets rather than fundamentals, often producing abrupt, temporary moves that mean-revert in early January.",
  },
];
