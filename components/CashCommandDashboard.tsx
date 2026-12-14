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

  const Gauge = ({ label, value, percent }: { label: string; value: string; percent: number }) => (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        width: 240,
        height: 240,
        borderRadius: '50%',
        background: `conic-gradient(#CCF492 ${percent}%, #1a1a1a ${percent}%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 60px rgba(204, 244, 146, 0.12)'
      }}>
        <div style={{
          width: 180,
          height: 180,
          borderRadius: '50%',
          background: '#000',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid #222'
        }}>
          <div style={{ fontSize: 12, color: '#666', letterSpacing: '1px', marginBottom: 6 }}>{label}</div>
          <div style={{ fontSize: 28, fontWeight: 600, color: '#CCF492' }}>{value}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '48px 24px' }}>
        <div style={{ marginBottom: 48 }}>
          <h1 style={{ fontSize: 32, fontWeight: 600, margin: 0, letterSpacing: '-0.5px' }}>Cash Command</h1>
          <p style={{ color: '#666', margin: '8px 0 0', fontSize: 15 }}>Week of 15 December</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 80, marginBottom: 48, flexWrap: 'wrap' }}>
          <Gauge label="CASH POSITION" value={formatCurrency(cashPosition)} percent={68} />
          <Gauge label="RUNWAY" value={`${runwayWeeks} wks`} percent={42} />
        </div>

        <div style={{
          background: '#0a0a0a',
          border: '1px solid rgba(204,244,146,0.25)',
          borderRadius: 20,
          padding: '24px 32px',
          marginBottom: 40,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: 12, color: '#666', letterSpacing: '1px' }}>PIPELINE HEALTH</div>
            <div style={{ fontSize: 28, fontWeight: 600, color: '#CCF492', marginTop: 4 }}>Healthy</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 32, fontWeight: 600 }}>{formatCurrency(pipelineRemaining)}</div>
            <div style={{ fontSize: 13, color: '#666' }}>remaining</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
          <button onClick={() => setWeekOffset(w => w - 1)} style={{ background: 'none', border: 'none', color: '#CCF492', fontSize: 36, cursor: 'pointer' 
