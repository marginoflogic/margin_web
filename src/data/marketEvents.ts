export interface MarketEvent {
  date: string;
  title: string;
  impact: string;
}

export const marketEvents: MarketEvent[] = [
  {
    date: "Dec 17",
    title: "ECB Rate Decision",
    impact:
      "Liquidity pulls back ahead of the announcement, widening spreads. Upon release, repricing of EUR interest rate expectations frequently triggers sharp liquidity sweeps of nearby highs and lows before establishing a directional move.",
  },
  {
    date: "Dec 17",
    title: "BoE Rate Decision",
    impact:
      "Thin order books ahead of the rate statement increase slippage risk. GBP pairs often produce rapid two-way spikes that clear resting stop orders before settling into new intraday volume levels.",
  },
  {
    date: "Dec 18",
    title: "BoJ Rate Decision",
    impact:
      "Shifts in Japanese yield expectations directly affect global carry trades. Expect sudden volatility bursts across JPY pairs with spillover into US yields and equity indices during the Asian and early London sessions.",
  },
  {
    date: "Dec 18",
    title: "Quadruple Witching (Quarterly OPEX)",
    impact:
      "Simultaneous expiration of stock and index options and futures. During the session, dealer hedging often pins price near major strike levels; once contracts expire, price is released and frequently initiates strong directional moves in the following sessions.",
  },
  {
    date: "Dec 24–25",
    title: "Major Market Holidays (US / EU / UK)",
    impact:
      "Primary institutional liquidity providers are offline. Thin order books lead to widened spreads, erratic price gaps on minimal volume, and unreliable breakouts of technical levels.",
  },
  {
    date: "Dec 31",
    title: "Month-End, Quarter-End & Year-End Rebalancing",
    impact:
      "Large funds mechanically adjust allocations into the 16:00 London close to match target weights. This generates abrupt flows and liquidity sweeps, while closing out old monthly volume barriers and setting the stage for new volume structures in January.",
  },
];
