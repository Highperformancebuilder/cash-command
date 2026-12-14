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
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">Cash Command</h1>
          <p className="text-sm text-gray-400 mt-1">Week of 15 December</p>
        </div>

        {/* Opening / Closing - Dominant */}
        <div className="bg-[#111111] border border-[#CCF492]/20 rounded-2xl p-8 mb-6">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-400 mb-1">Opening Balance</p>
              <p className="text-5xl font-semibold text-[#CCF492]">{formatCurrency(openingBalance)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400 mb-1">Closing Balance</p>
              <p className="text-5xl font-semibold">{formatCurrency(closingBalance)}</p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <span className="text-[#CCF492] text-lg font-medium">
              +{formatCurrency(closingBalance - openingBalance)} this week
            </span>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => setWeekOffset(w => w - 1)}
            className="text-[#CCF492] text-3xl hover:opacity-80"
          >
            ←
          </button>
          <div className="text-center">
            <p className="text-lg font-medium">Week of 15 Dec</p>
            <div className="flex gap-2 mt-2 justify-center">
              {[4, 8, 12].map(w => (
                <button
                  key={w}
                  onClick={() => setWeekOffset(o => o + w)}
                  className="text-xs px-3 py-1 rounded-full border border-[#CCF492]/40 text-[#CCF492] hover:bg-[#CCF492]/10"
                >
                  +{w}w
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setWeekOffset(w => w + 1)}
            className="text-[#CCF492] text-3xl hover:opacity-80"
          >
            →
          </button>
        </div>

        {/* This Week + Pipeline side by side on larger screens */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#111111] rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-medium text-[#CCF492] mb-5">This Week</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Expected Money In</span>
                <span className="text-xl font-medium text-[#CCF492]">{formatCurrency(moneyIn)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Project Costs Out</span>
                <span className="text-xl font-medium">{formatCurrency(projectCostsOut)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Operating Expenses Out</span>
                <span className="text-xl font-medium">{formatCurrency(operatingOut)}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#111111] rounded-2xl p-6 border border-[#CCF492]/30">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm text-gray-400">Pipeline Health</p>
                <p className="text-3xl font-semibold text-[#CCF492] mt-1">Healthy</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-semibold">{formatCurrency(pipelineRemaining)}</p>
                <p className="text-sm text-gray-400">remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
