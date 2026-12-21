export interface MarketEvent {
  date: string;
  endDate: string; // YYYY-MM-DD (posledný deň trvania udalosti)
  title: string;
  impact: string;
  featured?: boolean;
}

export interface MacroEvent {
  date: string;
  endDate: string; // YYYY-MM-DD
  time: string;
  currency: "USD" | "EUR" | "GBP" | "JPY" | "CHF" | "CAD" | "AUD" | "NZD";
  event: string;
  forecast: string;
  previous: string;
}

export const marketEvents: MarketEvent[] = [
  {
    date: "Dec 17",
    endDate: "2026-12-17",
    title: "ECB Rate Decision",
    impact:
      "Before the announcement, big players pull their orders off the market, making spreads wider. Once the rate is released, price often spikes sharply in both directions to trigger stop losses around recent highs and lows before choosing a real direction on EUR pairs.",
    featured: true,
  },
  {
    date: "Dec 17",
    endDate: "2026-12-17",
    title: "BoE Rate Decision",
    impact:
      "Fewer orders on the books right before the release mean higher slippage risk. GBP pairs frequently make fast, erratic swings that clear out nearby stop orders before settling into new intraday volume levels.",
  },
  {
    date: "Dec 18",
    endDate: "2026-12-18",
    title: "BoJ Rate Decision",
    impact:
      "Changes in Japanese interest rates directly affect how much money flows into or out of the yen. Expect sudden, sharp price moves across all JPY pairs during the Asian and early London sessions, often spilling over into stock indices.",
  },
  {
    date: "Dec 18",
    endDate: "2026-12-18",
    title: "Quadruple Witching (Quarterly OPEX)",
    impact:
      "Four times a year, major stock and index options and futures expire on the same day. During the session, large players hedge their positions, which often keeps price stuck near major price levels. Once the contracts expire, that pressure disappears and price frequently starts a strong directional move in the following days.",
    featured: true,
  },
  {
    date: "Dec 24–25",
    endDate: "2026-12-25",
    title: "Major Market Holidays (US / EU / UK)",
    impact:
      "Major banks and funds are closed. With very little money moving through forex, spreads get wide, price can jump unpredictably on low volume, and normal chart breakouts often fail.",
    featured: true,
  },
  {
    date: "Dec 31",
    endDate: "2026-12-31",
    title: "Month-End Rebalancing",
    impact:
      "At the end of every month, large funds adjust their currency positions around the 16:00 London close to match their target balances. This creates sudden bursts of buying or selling that ignore normal chart patterns, sweeps nearby stop losses, and closes out old monthly volume barriers as new ones begin to form.",
    featured: true,
  },
  {
    date: "Dec 31",
    endDate: "2026-12-31",
    title: "Quarter-End Rebalancing",
    impact:
      "Every three months, large pension and investment funds shift bigger amounts of money between stocks, bonds, and currencies. At the same time, banks reduce their open positions, which temporarily reduces liquidity in forex and makes price swings sharper than on a regular month-end.",
  },
  {
    date: "Dec 31",
    endDate: "2026-12-31",
    title: "Year-End Closing & Tax Flows",
    impact:
      "Many funds close losing trades for tax purposes and lock in their yearly results, leaving forex with the lowest trading volume of the year. Price moves in late December are often temporary; once January starts and big funds put fresh money back to work, these moves frequently reverse.",
  },
];

export const macroEvents: MacroEvent[] = [
  {
    date: "Dec 14",
    endDate: "2026-12-14",
    time: "14:30",
    currency: "CAD",
    event: "CPI Inflation (YoY)",
    forecast: "2.6%",
    previous: "3.1%",
  },
  {
    date: "Dec 15",
    endDate: "2026-12-15",
    time: "08:00",
    currency: "GBP",
    event: "Unemployment Rate",
    forecast: "4.6%",
    previous: "4.6%",
  },
  {
    date: "Dec 16",
    endDate: "2026-12-16",
    time: "08:00",
    currency: "GBP",
    event: "CPI Inflation (YoY)",
    forecast: "2.9%",
    previous: "2.8%",
  },
  {
    date: "Dec 16",
    endDate: "2026-12-16",
    time: "14:30",
    currency: "USD",
    event: "Core Retail Sales (MoM)",
    forecast: "0.3%",
    previous: "0.4%",
  },
  {
    date: "Dec 17",
    endDate: "2026-12-17",
    time: "13:00",
    currency: "GBP",
    event: "BoE Interest Rate Decision",
    forecast: "—",
    previous: "—",
  },
  {
    date: "Dec 17",
    endDate: "2026-12-17",
    time: "14:15",
    currency: "EUR",
    event: "ECB Interest Rate Decision",
    forecast: "—",
    previous: "—",
  },
  {
    date: "Dec 18",
    endDate: "2026-12-18",
    time: "04:00",
    currency: "JPY",
    event: "BoJ Interest Rate Decision",
    forecast: "—",
    previous: "—",
  },
  {
    date: "Dec 18",
    endDate: "2026-12-18",
    time: "14:30",
    currency: "USD",
    event: "Core PCE Price Index (MoM)",
    forecast: "—",
    previous: "—",
  },
  {
    date: "Dec 23",
    endDate: "2026-12-23",
    time: "14:30",
    currency: "CAD",
    event: "GDP (MoM)",
    forecast: "—",
    previous: "—",
  },
];
