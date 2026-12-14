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
    <main className="min-h-screen bg-black text-white p-4 md:p-6">
      <div className="max-w-md mx-auto">
        <div className="bg-charcoal rounded-2xl p-6 mb-4 border border-lime/20">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-sm text-gray-400">Opening Balance</p>
              <p className="text-3xl font-bold text-lime">{formatCurrency(openingBalance)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Closing Balance</p>
              <p className="text-3xl font-bold">{formatCurrency(closingBalance)}</p>
            </div>
          </div>
          <div className="mt-3 text-center text-lime text-sm">
            +{formatCurrency(closingBalance - openingBalance)} this week
          </div>
        </div>

        <div className="flex items-center justify-between bg-charcoal rounded-xl p-3 mb-4">
          <button onClick={() => setWeekOffset(weekOffset - 1)} className="text-lime text-2xl px-3">←</button>
          <div className="text-center">
            <p className="font-medium">Week of 15 Dec</p>
            <p className="text-xs text-gray-400">Offset: {weekOffset}</p>
          </div>
          <button onClick={() => setWeekOffset(weekOffset + 1)} className="text-lime text-2xl px-3">→</button>
        </div>

        <div className="flex justify-center gap-2 mb-6">
          {[4, 8, 12].map((weeks) => (
            <button
              key={weeks}
              onClick={() => setWeekOffset(weekOffset + weeks)}
              className="text-xs bg-charcoal text-lime px-3 py-1 rounded-full border border-lime/30"
            >
              +{weeks}w
            </button>
          ))}
        </div>

        <div className="bg-charcoal rounded-2xl p-5 mb-4">
          <h2 className="text-lg font-semibold mb-4 text-lime">This Week</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-300">Expected Money In</span>
              <span className="font-medium text-lime">{formatCurrency(moneyIn)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Project Costs Out</span>
              <span className="font-medium">{formatCurrency(projectCostsOut)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Operating Expenses Out</span>
              <span className="font-medium">{formatCurrency(operatingOut)}</span>
            </div>
          </div>
        </div>

        <div className="bg-charcoal rounded-2xl p-5 border border-lime/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Pipeline Health</p>
              <p className="text-xl font-bold text-lime">Healthy</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{formatCurrency(pipelineRemaining)}</p>
              <p className="text-xs text-gray-400">remaining</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
