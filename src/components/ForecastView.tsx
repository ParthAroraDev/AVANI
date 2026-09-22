import React, { useState } from 'react';
import { DailyForecast, HourlyForecast } from '../types';

interface ForecastViewProps {
  dailyList: DailyForecast[];
  hourlyList: HourlyForecast[];
  location: string;
}

export const ForecastView: React.FC<ForecastViewProps> = ({
  dailyList,
  hourlyList,
  location,
}) => {
  const [activeTab, setActiveTab] = useState<'7day' | '24hour'>('7day');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          Forecast Center
        </div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1.5">
          📅 Extended Meteorological Forecast for {location}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Multi-day atmospheric projections and 24-hour hour-by-hour trajectory.
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('7day')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
            activeTab === '7day'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          📊 7-Day Extended Outlook
        </button>
        <button
          onClick={() => setActiveTab('24hour')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
            activeTab === '24hour'
              ? 'bg-sky-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          ⏱️ 24-Hour Hourly Timeline
        </button>
      </div>

      {activeTab === '7day' ? (
        <div className="space-y-3">
          {dailyList.map((d, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-[140px]">
                <div className="font-bold text-slate-900">{d.day}</div>
                <div className="text-xs text-slate-400">{d.date}</div>
              </div>

              <div className="flex items-center gap-3 min-w-[180px]">
                <span className="text-2xl">
                  {d.rainProb >= 70 ? '⛈️' : d.rainProb >= 40 ? '🌦️' : '⛅'}
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{d.condition}</div>
                  <div className="text-xs font-semibold text-sky-600">💧 {d.rainProb}% rain chance</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-base font-extrabold text-amber-600">{d.high}°</span>
                <span className="text-sm font-semibold text-slate-400">/ {d.low}°</span>
              </div>

              <p className="text-xs text-slate-600 max-w-sm sm:text-right sm:max-w-xs">
                {d.summary}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-900">24-Hour Continuous Timeline</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {hourlyList.map((h, i) => (
              <div key={i} className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
                <div className="text-xs font-semibold text-slate-500">{h.time}</div>
                <div className="text-2xl my-2">
                  {h.rainProb >= 70 ? '⛈️' : h.rainProb >= 40 ? '🌦️' : '⛅'}
                </div>
                <div className="text-base font-bold text-slate-900">{h.temp}°C</div>
                <div className="text-xs font-semibold text-sky-600 mt-1">💧 {h.rainProb}%</div>
                <div className="text-[11px] text-slate-500 mt-0.5">💨 {h.wind} km/h</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
