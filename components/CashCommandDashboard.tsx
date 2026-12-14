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
    <div style={{ background: '#000000', color: '#fff', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', padding: '40px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 600, margin: 0, letterSpacing: '-0.5px' }}>Cash Command</h1>
          <p style={{ color: '#888', margin: '6px 0 0', fontSize: '15px' }}>Week of 15 December</p>
        </div>

        {/* Gauges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {/* Cash Position Gauge */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '220px', height: '220px', borderRadius: '50%',
              background: 'conic-gradient(#CCF492 0% 65%, #222 65% 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 40px rgba(204,244,146,0.15)'
            }}>
              <div style={{
                width: '170px', height: '170px', borderRadius: '50%', background: '#000',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
              }}>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>CASH POSITION</div>
                <div style={{ fontSize: '32px', fontWeight: 600, color: '#CCF492' }}>{formatCurrency(cashPosition)}</div>
              </div>
            </div>
          </div>

          {/* Runway Gauge */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '220px', height: '220px', borderRadius: '50%',
              background: 'conic-gradient(#CCF492 0% 45%, #222 45% 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 40px rgba(204,244,146,0.15)'
            }}>
              <div style={{
                width: '170px', height: '170px', borderRadius: '50%', background: '#000',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
              }}>
                <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>RUNWAY</div>
                <div style={{ fontSize: '32px', fontWeight: 600, color: '#CCF492' }}>{runwayWeeks} wks</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline Health */}
        <div style={{
          background: '#111', border: '1px solid rgba(204,244,146,0.3)', borderRadius: '16px',
          padding: '20px 28px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '13px', color: '#888' }}>PIPELINE HEALTH</div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: '#CCF492', marginTop: '4px' }}>Healthy</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '28px', fontWeight: 600 }}>{formatCurrency(pipelineRemaining)}</div>
            <div style={{ fontSize: '13px', color: '#888' }}>remaining</div>
          </div>
        </div>

        {/* Week Nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <button onClick={() => setWeekOffset(w => w - 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: '32px', cursor: 'pointer' }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '16px', fontWeight: 500 }}>Week of 15 Dec</div>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
              {[4, 8, 12].map(w => (
                <button key={w} onClick={() => setWeekOffset(o => o + w)} style={{
                  background: '#111', color: '#CCF492', border: '1px solid rgba(204,244,146,0.4)',
                  borderRadius: '999px', padding: '4px 12px', fontSize: '12px', cursor: 'pointer'
                }}>+{w}w</button>
              ))}
            </div>
          </div>
          <button onClick={() => setWeekOffset(w => w + 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: '32px', cursor: 'pointer' }}>→</button>
        </div>

        {/* This Week */}
        <div style={{ background: '#111', borderRadius: '16px', padding: '28px' }}>
          <div style={{ fontSize: '16px', fontWeight: 600, color: '#CCF492', marginBottom: '20px' }}>This Week</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#ccc' }}>Expected Money In</span>
              <span style={{ fontWeight: 600, color: '#CCF492' }}>{formatCurrency(moneyIn)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#ccc' }}>Project Costs Out</span>
              <span style={{ fontWeight: 600 }}>{formatCurrency(projectOut)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#ccc' }}>Operating Expenses Out</span>
              <span style={{ fontWeight: 600 }}>{formatCurrency(operatingOut)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
