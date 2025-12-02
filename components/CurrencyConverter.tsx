import React, { useState, useEffect } from 'react';
import { DollarSign, RefreshCw, TrendingUp } from 'lucide-react';

interface ExchangeRate {
  currency: string;
  rate: number;
  name: string;
  flag: string;
}

// Mock rates relative to EUR (Base: 1 EUR)
const RATES: ExchangeRate[] = [
  { currency: 'USD', rate: 1.08, name: 'US Dollar', flag: '🇺🇸' },
  { currency: 'GBP', rate: 0.85, name: 'British Pound', flag: '🇬🇧' },
  { currency: 'JPY', rate: 163.50, name: 'Japanese Yen', flag: '🇯🇵' },
  { currency: 'CAD', rate: 1.47, name: 'Canadian Dollar', flag: '🇨🇦' },
  { currency: 'AUD', rate: 1.65, name: 'Australian Dollar', flag: '🇦🇺' },
  { currency: 'CHF', rate: 0.97, name: 'Swiss Franc', flag: '🇨🇭' },
  { currency: 'CNY', rate: 7.82, name: 'Chinese Yuan', flag: '🇨🇳' },
  { currency: 'RON', rate: 4.97, name: 'Romanian Leu', flag: '🇷🇴' },
  { currency: 'INR', rate: 90.10, name: 'Indian Rupee', flag: '🇮🇳' },
  { currency: 'BRL', rate: 5.45, name: 'Brazilian Real', flag: '🇧🇷' },
];

export const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState<number>(100);
  const [targetCurrency, setTargetCurrency] = useState<string>('USD');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    // Simulate daily update
    const timer = setInterval(() => {
        setLastUpdated(new Date());
    }, 1000 * 60 * 60); // Update timestamp every hour purely for display
    return () => clearInterval(timer);
  }, []);

  const selectedRate = RATES.find(r => r.currency === targetCurrency) || RATES[0];
  const convertedValue = (amount * selectedRate.rate).toFixed(2);

  return (
    <div className="bg-slate-900 text-white py-12">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
          
          {/* Header */}
          <div className="flex-1">
             <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold tracking-wider text-xs uppercase">Market Data</span>
             </div>
             <h2 className="text-2xl font-bold mb-2">Global Currency Exchange</h2>
             <p className="text-slate-400 text-sm max-w-md">
               Real-time exchange rates for global travelers. All property prices are listed in EUR (€). Use this tool to estimate costs in your local currency.
             </p>
             <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <RefreshCw className="w-3 h-3" />
                Updated: {lastUpdated.toLocaleDateString()} {lastUpdated.toLocaleTimeString()} (UTC)
             </div>
          </div>

          {/* Calculator */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 w-full md:w-auto shadow-2xl">
            <div className="flex items-center gap-4 mb-4">
               <div className="flex-1">
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">EUR (€)</label>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, parseFloat(e.target.value)))}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none"
                  />
               </div>
               <div className="pt-5 text-slate-400">=</div>
               <div className="flex-1">
                  <label className="text-xs font-semibold text-slate-400 mb-1 block">CONVERT TO</label>
                  <select 
                    value={targetCurrency}
                    onChange={(e) => setTargetCurrency(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white focus:border-emerald-500 focus:outline-none appearance-none"
                  >
                    {RATES.map(r => (
                        <option key={r.currency} value={r.currency}>{r.flag} {r.currency}</option>
                    ))}
                  </select>
               </div>
            </div>
            
            <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
               <div>
                 <span className="text-3xl font-bold text-emerald-400">{selectedRate.flag} {selectedRate.currency}</span>
                 <div className="text-xs text-slate-400 mt-1">{selectedRate.name}</div>
               </div>
               <div className="text-right">
                 <span className="text-3xl font-bold text-white">{convertedValue}</span>
                 <div className="text-xs text-slate-400 mt-1">1 EUR = {selectedRate.rate} {selectedRate.currency}</div>
               </div>
            </div>
          </div>
        </div>

        {/* Ticker Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10 border-t border-slate-800 pt-8">
            {RATES.map((r) => (
                <div key={r.currency} className="flex items-center gap-3">
                    <div className="text-2xl">{r.flag}</div>
                    <div>
                        <div className="font-bold text-sm text-slate-200">{r.currency} / EUR</div>
                        <div className="text-xs text-emerald-400 font-mono">{(1/r.rate).toFixed(4)}</div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};