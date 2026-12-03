import React, { useState } from 'react';
import { BarChart2, TrendingUp } from 'lucide-react';

export const ComplexityPage: React.FC = () => {
  const [n, setN] = useState<number>(16);

  // Compute values for various complexities at n
  const complexities = [
    { name: 'O(1)', desc: 'Constant', formula: (val: number) => 1, color: '#4ade80' },
    { name: 'O(log n)', desc: 'Logarithmic', formula: (val: number) => Math.log2(val), color: '#60a5fa' },
    { name: 'O(n)', desc: 'Linear', formula: (val: number) => val, color: '#facc15' },
    { name: 'O(n log n)', desc: 'Linearithmic', formula: (val: number) => val * Math.log2(val), color: '#fb923c' },
    { name: 'O(n²)', desc: 'Quadratic', formula: (val: number) => val * val, color: '#f87171' },
    { name: 'O(2ⁿ)', desc: 'Exponential', formula: (val: number) => Math.min(10000, Math.pow(2, val)), color: '#ec4899' },
  ];

  // Scale max value for display
  const maxVal = Math.max(...complexities.map(c => c.formula(n)));

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '36px 20px 80px', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--coral)', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', marginBottom: 8 }}>
          <BarChart2 size={16} />
          <span>Visual Analysis</span>
        </div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 900, color: 'var(--text)' }}>
          Complexity Growth Charts
        </h1>
        <p style={{ color: 'var(--text-muted)', margin: '8px 0 0', fontSize: 15 }}>
          See how algorithmic operations scale as input size <code>n</code> expands from 1 to 64.
        </p>
      </div>

      {/* Input Slider */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px', display: 'flex', alignItems: 'center', gap: 20 }}>
        <span style={{ fontWeight: 600, fontSize: 14 }}>Input Size (n):</span>
        <input
          type="range"
          min="2"
          max="32"
          value={n}
          onChange={(e) => setN(parseInt(e.target.value, 10))}
          style={{ flex: 1, accentColor: 'var(--coral)' }}
        />
        <span style={{ fontFamily: 'var(--font-mono, monospace)', fontWeight: 700, fontSize: 18, color: 'var(--coral)', minWidth: 40, textAlign: 'right' }}>
          {n}
        </span>
      </div>

      {/* Growth Comparison Bars */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Operation Counts at n = {n}</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {complexities.map((c) => {
            const rawOps = c.formula(n);
            const ops = Math.round(rawOps * 10) / 10;
            const barWidth = Math.min(100, Math.max(2, (rawOps / maxVal) * 100));

            return (
              <div key={c.name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ fontWeight: 600, color: 'var(--text)' }}>
                    <span style={{ color: c.color, fontFamily: 'var(--font-mono, monospace)' }}>{c.name}</span> — {c.desc}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--text-muted)' }}>
                    {ops > 10000 ? '> 10,000 ops' : `${ops.toLocaleString()} ops`}
                  </span>
                </div>
                <div style={{ height: 10, background: 'var(--bg-overlay)', borderRadius: 5, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${barWidth}%`,
                      background: c.color,
                      borderRadius: 5,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ComplexityPage;
