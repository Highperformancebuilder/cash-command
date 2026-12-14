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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div style={{ backgroundColor: '#000000', color: '#ffffff', minHeight: '100vh', padding: '16px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '420px', margin: '0 auto' }}>
        
        {/* Opening / Closing */}
        <div style={{ backgroundColor: '#191919', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #CCF49233' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <p style={{ fontSize: '14px', color: '#9ca3af', margin: 0 }}>Opening Balance</p>
              <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#CCF492', margin: '4px 0 0 0' }}>{formatCurrency(openingBalance)}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '14px', color: '#9ca3af', margin: 0 }}>Closing Balance</p>
              <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '4px 0 0 0' }}>{formatCurrency(closingBalance)}</p>
            </div>
          </div>
          <div style={{ marginTop: '12px', textAlign: 'center', color: '#CCF492', fontSize: '14px' }}>
            +{formatCurrency(closingBalance - openingBalance)} this week
          </div>
        </div>

        {/* Week Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#191919', borderRadius: '12px', padding: '12px', marginBottom: '12px' }}>
          <button onClick={() => setWeekOffset(weekOffset - 1)} style={{ color: '#CCF492', fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }}>←</button>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, fontWeight: 500 }}>Week of 15 Dec</p>
            <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>Offset: {weekOffset}</p>
          </div>
          <button onClick={() => setWeekOffset(weekOffset + 1)} style={{ color: '#CCF492', fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }}>→</button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
          {[4, 8, 12].map((weeks) => (
            <button
              key={weeks}
              onClick={() => setWeekOffset(weekOffset + weeks)}
              style={{ fontSize: '12px', backgroundColor: '#191919', color: '#CCF492', padding: '4px 12px', borderRadius: '999px', border: '1px solid #CCF49255', cursor: 'pointer' }}
            >
              +{weeks}w
            </button>
          ))}
        </div>

        {/* This Week */}
        <div style={{ backgroundColor: '#191919', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '16px', color: '#CCF492', marginTop: 0 }}>This Week</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#d1d5db' }}>Expected Money In</span>
              <span style={{ fontWeight: 500, color: '#CCF492' }}>{formatCurrency(moneyIn)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#d1d5db' }}>Project Costs Out</span>
              <span style={{ fontWeight: 500 }}>{formatCurrency(projectCostsOut)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#d1d5db' }}>Operating Expenses Out</span>
              <span style={{ fontWeight: 500 }}>{formatCurrency(operatingOut)}</span>
            </div>
          </div>
        </div>

        {/* Pipeline */}
        <div style={{ backgroundColor: '#191919', borderRadius: '16px', padding: '20px', border: '1px solid #CCF49255' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '14px', color: '#9ca3af', margin: 0 }}>Pipeline Health</p>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#CCF492', margin: '4px 0 0 0' }}>Healthy</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{formatCurrency(pipelineRemaining)}</p>
              <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>remaining</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
