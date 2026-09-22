import React from 'react';
import { History, TrendingUp, CloudRain, Thermometer } from 'lucide-react';

interface HistoryViewProps {
  location: string;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ location }) => {
  const yearsData = [
    { year: 2016, temp: 29.1, rain: 95 },
    { year: 2017, temp: 28.5, rain: 110 },
    { year: 2018, temp: 30.2, rain: 80 },
    { year: 2019, temp: 27.8, rain: 140 },
    { year: 2020, temp: 28.9, rain: 125 },
    { year: 2021, temp: 29.4, rain: 130 },
    { year: 2022, temp: 31.0, rain: 75 },
    { year: 2023, temp: 28.2, rain: 160 },
    { year: 2024, temp: 29.8, rain: 115 },
    { year: 2025, temp: 28.4, rain: 105 },
    { year: 2026, temp: 28.0, rain: 118 },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
          Climate Science & Trends
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5 flex items-center gap-2">
          <History className="w-6 h-6 text-indigo-600" />
          10-Year Climate Analysis ({location})
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Comparing present-day meteorological readings with a decade of September historical records.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Thermometer className="w-4 h-4 text-rose-500" /> September Mean Temp
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">29.1°C</div>
          <div className="text-xs font-bold text-emerald-600 mt-1">-1.1°C cooler anomaly today</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <CloudRain className="w-4 h-4 text-sky-500" /> Decade Mean Rainfall
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">113.5 mm</div>
          <div className="text-xs font-bold text-sky-600 mt-1">+4.5 mm season surplus</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <TrendingUp className="w-4 h-4 text-indigo-500" /> Monsoon Withdrawal
          </div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2">Oct 02 - 05</div>
          <div className="text-xs font-bold text-indigo-600 mt-1">4 days delayed withdrawal</div>
        </div>
      </div>

      {/* 10-Year Trend Visualization */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Decade Historical Comparison (2016 – 2026)</h2>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1 text-sky-600">
              <span className="w-3 h-3 bg-sky-400 rounded-sm inline-block" /> Rainfall (mm)
            </span>
            <span className="flex items-center gap-1 text-rose-600">
              <span className="w-3 h-1 bg-rose-500 inline-block" /> Mean Temp (°C)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-11 gap-1.5 pt-6 items-end h-56 border-b border-slate-200 pb-2">
          {yearsData.map((d) => (
            <div key={d.year} className="flex flex-col items-center h-full justify-end group">
              <div className="text-[10px] font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition mb-1">
                {d.rain}mm
              </div>
              <div
                className="w-full max-w-[32px] bg-sky-200 hover:bg-sky-400 rounded-t-sm transition-all"
                style={{ height: `${(d.rain / 170) * 100}%` }}
              />
              <div className="text-[10px] font-bold text-slate-600 mt-2">{d.year}</div>
              <div className="text-[10px] font-semibold text-rose-600">{d.temp}°</div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 leading-relaxed pt-2">
          <b>Climatological Finding:</b> 2026 exhibits increased frequency of localized convective cloudbursts accompanied by lower surface temperatures, typical of active late-monsoon troughs passing over Haryana and the Indo-Gangetic plains.
        </p>
      </div>
    </div>
  );
};
