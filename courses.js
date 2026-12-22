export const COURSE_MODULES = [
  {
    id: 'm1',
    level: 'Beginner',
    title: '1. Stock Market Basics (A-to-Z)',
    duration: '15 mins',
    notes: 'Understand exchanges (NSE/BSE), indices (NIFTY 50, SENSEX), demat accounts, liquidity, and order types.',
    quiz: {
      q: 'What does NIFTY 50 represent?',
      options: ['Top 50 NSE companies', '50 mutual funds', '50 currency pairs'],
      answer: 0
    }
  },
  {
    id: 'm2',
    level: 'Beginner',
    title: '2. Candlestick Anatomy & Patterns',
    duration: '22 mins',
    notes: 'Read open, high, low, close wicks. Spot bullish engulfing, hammer, and doji candles near key support/resistance.',
    quiz: {
      q: 'A long lower shadow at support often indicates:',
      options: ['Buyer rejection of lower prices', 'Exchange closure', 'Zero volume'],
      answer: 0
    }
  },
  {
    id: 'm3',
    level: 'Intermediate',
    title: '3. EMA 9, EMA 20, VWAP & RSI',
    duration: '25 mins',
    notes: 'Combine fast/slow EMAs with VWAP intraday bias and RSI momentum (45/50/55 zones) to avoid choppy fakeouts.',
    quiz: {
      q: 'Why combine EMA with RSI?',
      options: ['Confirm trend + momentum', 'Bypass stop-loss', 'Eliminate taxes'],
      answer: 0
    }
  },
  {
    id: 'm4',
    level: 'Intermediate',
    title: '4. Options Basics & Position Sizing',
    duration: '28 mins',
    notes: 'Learn CE/PE strikes, implied volatility, theta decay, and risking at most 1–2% of capital per trade.',
    quiz: {
      q: 'Theta decay primarily erodes:',
      options: ['Option time value', 'Index face value', 'Brokerage'],
      answer: 0
    }
  },
  {
    id: 'm5',
    level: 'Advanced',
    title: '5. Spreads, Straddles & Iron Condors',
    duration: '30 mins',
    notes: 'Structure defined-risk strategies around expiry and event volatility with clear max-loss boundaries.',
    quiz: {
      q: 'Main benefit of defined-risk spreads:',
      options: ['Capped maximum loss', 'Guaranteed profit', 'No margin needed'],
      answer: 0
    }
  }
];
