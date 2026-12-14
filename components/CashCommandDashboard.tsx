'use client';

import { useState } from 'react';

export default function CashCommandDashboard() {
  const [weekOffset, setWeekOffset] = useState(0);

  const cashPosition = 84250;
  const runwayWeeks = 11;
  const pipelineRemaining = 412000;
  const moneyIn = 28400;
  const projectOut = 15600;
  const operatingOut = 6200;

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 0 }).format(n);

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 600, marginBottom: '8px' }}>Cash Command</h1>
        <p style={{ color: '#888', marginBottom: '40px' }}>Week of 15 December</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '40px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: 'conic-gradient(#CCF492 68%, #222 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(204,244,146,0.2)' }}>
              <div style={{ width: 150, height: 150, borderRadius: '50%', background: '#000', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 12, color: '#888' }}>CASH POSITION</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#CCF492' }}>{formatCurrency(cashPosition)}</div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: 'conic-gradient(#CCF492 42%, #222 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(204,244,146,0.2)' }}>
              <div style={{ width: 150, height: 150, borderRadius: '50%', background: '#000', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 12, color: '#888' }}>RUNWAY</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: '#CCF492' }}>{runwayWeeks} wks</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: '#111', border: '1px solid #CCF49240', borderRadius: 16, padding: '20px 24px', marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, color: '#888' }}>PIPELINE HEALTH</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: '#CCF492' }}>Healthy</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 26, fontWeight: 600 }}>{formatCurrency(pipelineRemaining)}</div>
            <div style={{ fontSize: 12, color: '#888' }}>remaining</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <button onClick={() => setWeekOffset(w => w - 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: 28, cursor: 'pointer' }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <div>Week of 15 Dec</div>
            <div style={{ marginTop: 8 }}>
              {[4, 8, 12].map(w => (
                <button key={w} onClick={() => setWeekOffset(o => o + w)} style={{ margin: '0 4px', background: '#111', color: '#CCF492', border: '1px solid #CCF49250', borderRadius: 20, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>+{w}w</button>
              ))}
            </div>
          </div>
          <button onClick={() => setWeekOffset(w => w + 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: 28, cursor: 'pointer' }}>→</button>
        </div>

        <div style={{ background: '#111', borderRadius: 16, padding: 24 }}>
          <div style={{ color: '#CCF492', fontWeight: 600, marginBottom: 16 }}>This Week</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span>Expected Money In</span><span style={{ color: '#CCF492', fontWeight: 600 }}>{formatCurrency(moneyIn)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}><span>Project Costs Out</span><span style={{ fontWeight: 600 }}>{formatCurrency(projectOut)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Operating Expenses Out</span><span style={{ fontWeight: 600 }}>{formatCurrency(operatingOut)}</span></div>
        </div>
      </div>
    </div>
  );
}
