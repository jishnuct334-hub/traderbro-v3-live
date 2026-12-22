import React, { useEffect, useState } from 'react';

function seedCandles() {
  let price = 24820;
  return Array.from({ length: 28 }, (_, i) => {
    const open = price;
    const delta = (Math.sin(i * 0.7) * 18) + ((i % 3) - 1) * 9;
    const close = Number((open + delta).toFixed(2));
    const high = Number((Math.max(open, close) + 8 + (i % 5)).toFixed(2));
    const low = Number((Math.min(open, close) - 8 - (i % 4)).toFixed(2));
    price = close;
    return { id: i, open, close, high, low };
  });
}

export default function LiveChart({ symbol = 'NIFTY 50' }) {
  const [candles, setCandles] = useState(seedCandles);

  useEffect(() => {
    const timer = setInterval(() => {
      setCandles((prev) => {
        const last = prev[prev.length - 1];
        const nextOpen = last.close;
        const delta = (Math.random() - 0.48) * 24;
        const nextClose = Number((nextOpen + delta).toFixed(2));
        const nextHigh = Number((Math.max(nextOpen, nextClose) + Math.random() * 10).toFixed(2));
        const nextLow = Number((Math.min(nextOpen, nextClose) - Math.random() * 10).toFixed(2));
        return [...prev.slice(1), { id: Date.now(), open: nextOpen, close: nextClose, high: nextHigh, low: nextLow }];
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const minVal = Math.min(...candles.map((c) => c.low));
  const maxVal = Math.max(...candles.map((c) => c.high));
  const range = Math.max(maxVal - minVal, 1);

  const yPos = (val) => 190 - ((val - minVal) / range) * 165;

  return (
    <div className="bg-[#0A192F] border border-gray-800 rounded-2xl p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-[#00B4D8]">{symbol} • Live Simulated Candle Stream</span>
        <span className="text-[11px] text-[#10B981]">● Streaming</span>
      </div>
      <svg viewBox="0 0 560 215" className="w-full h-48">
        {candles.map((c, idx) => {
          const x = 14 + idx * 19;
          const bull = c.close >= c.open;
          const color = bull ? '#10B981' : '#EF4444';
          const top = yPos(Math.max(c.open, c.close));
          const bot = yPos(Math.min(c.open, c.close));
          const bodyH = Math.max(bot - top, 3);
          return (
            <g key={c.id}>
              <line x1={x + 5} y1={yPos(c.high)} x2={x + 5} y2={yPos(c.low)} stroke={color} strokeWidth="1.5" />
              <rect x={x} y={top} width="10" height={bodyH} fill={color} rx="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
