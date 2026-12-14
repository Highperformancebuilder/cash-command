'use client';

import { useState } from 'react';

export default function CashCommandDashboard() {
  const [weekOffset, setWeekOffset] = useState(0);

  const openingBalance = 84250;
  const moneyIn = 28400;
  const projectCostsOut = 15600;
  const operatingOut = 6200;
  const closingBalance = openingBalance + moneyIn - projectCostsOut - operatingOut;
  const pipelineRemaining = 412000;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount);

  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 32px' }}>
        
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 600, margin: 0 }}>Cash Command</h1>
          <p style={{ color: '#9ca3af', margin: '6px 0 0 0', fontSize: '15px' }}>Week of 15 December</p>
        </div>

        {/* Opening / Closing */}
        <div style={{ backgroundColor: '#111111', border: '1px solid rgba(204, 244, 146, 0.25)', borderRadius: '20px', padding: '40px', marginBottom: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '14px', margin: '0 0 8px 0' }}>Opening Balance</p>
              <p style={{ fontSize: '52px', fontWeight: 600, color: '#CCF492', margin: 0 }}>{formatCurrency(openingBalance)}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: '#9ca3af', fontSize: '14px', margin: '0 0 8px 0' }}>Closing Balance</p>
              <p style={{ fontSize: '52px', fontWeight: 600, margin: 0 }}>{formatCurrency(closingBalance)}</p>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '28px', color: '#CCF492', fontSize: '18px', fontWeight: 500 }}>
            +{formatCurrency(closingBalance - openingBalance)} this week
          </div>
        </div>

        {/* Week Nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
          <button onClick={() => setWeekOffset(w => w - 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: '36px', cursor: 'pointer' }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 10px 0' }}>Week of 15 Dec</p>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
              {[4, 8, 12].map(w => (
                <button key={w} onClick={() => setWeekOffset(o => o + w)} style={{ background: '#111111', color: '#CCF492', border: '1px solid rgba(204,244,146,0.4)', borderRadius: '999px', padding: '6px 14px', fontSize: '13px', cursor: 'pointer' }}>
                  +{w}w
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setWeekOffset(w => w + 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: '36px', cursor: 'pointer' }}>→</button>
        </div>

        {/* Bottom cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{ backgroundColor: '#111111', borderRadius: '20px', padding: '32px' }}>
            <h2 style={{ color: '#CCF492', fontSize: '18px', fontWeight: 600, margin: '0 0 24px 0' }}>This Week</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#d1d5db' }}>Expected Money In</span>
                <span style={{ fontSize: '22px', fontWeight: 600, color: '#CCF492' }}>{formatCurrency(moneyIn)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#d1d5db' }}>Project Costs Out</span>
                <span style={{ fontSize: '22px', fontWeight: 600 }}>{formatCurrency(projectCostsOut)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#d1d5db' }}>Operating Expenses Out</span>
                <span style={{ fontSize: '22px', fontWeight: 600 }}>{formatCurrency(operatingOut)}</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#111111', borderRadius: '20px', padding: '32px', border: '1px solid rgba(204,244,146,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>Pipeline Health</p>
                <p style={{ fontSize: '32px', fontWeight: 600, color: '#CCF492', margin: '8px 0 0 0' }}>Healthy</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '32px', fontWeight: 600, margin: 0 }}>{formatCurrency(pipelineRemaining)}</p>
                <p style={{ color: '#9ca3af', fontSize: '14px', margin: '4px 0 0 0' }}>remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
