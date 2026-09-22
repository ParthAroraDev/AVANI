import React from 'react';
import { Radio, AlertOctagon, PhoneCall, CheckSquare } from 'lucide-react';
import { WeatherData } from '../types';

interface ResilienceViewProps {
  weather: WeatherData;
}

export const ResilienceView: React.FC<ResilienceViewProps> = ({ weather }) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Banner */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 text-amber-950 shadow-sm">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 font-bold text-lg text-amber-900">
            <Radio className="w-6 h-6 text-amber-600 animate-pulse" />
            📡 Resilience Mode Active — Low-Connectivity / Disaster Mode
          </div>
          <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-amber-500 text-white">
            OFFLINE CACHE
          </span>
        </div>
        <p className="text-sm text-amber-900/90 leading-relaxed">
          Designed for cyclones, torrential flood conditions, and rural mobile network failures. AVANI delivers the last confirmed meteorological snapshot and offline survival action plans without requiring active network pings.
        </p>
      </div>

      {/* Cached Data Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-300 shadow-sm">
        <div className="flex items-center justify-between text-xs mb-3">
          <span className="font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4" />
            CACHED METEOROLOGICAL DATA — NOT REAL-TIME
          </span>
          <span className="text-slate-500 font-medium">Last Saved Snapshot: <b>{weather.lastUpdated}</b></span>
        </div>

        <div className="flex items-baseline gap-4 mt-2">
          <span className="text-5xl font-extrabold text-slate-900">{weather.temperature}°C</span>
          <span className="text-xl font-semibold text-slate-600">{weather.condition} (Feels {weather.feelsLike}°C)</span>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-6 text-xs text-slate-600">
          <span>Location: <b>{weather.location}</b></span>
          <span>Humidity: <b>{weather.humidity}%</b></span>
          <span>Rain Risk: <b>{weather.rainProbability}%</b></span>
          <span>Air Quality: <b>{weather.aqi} AQI</b></span>
        </div>
      </div>

      {/* Offline Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-rose-950">
          <h2 className="font-bold text-base text-rose-900 mb-1">🚨 Last Recorded Storm Warning</h2>
          <div className="text-xs font-semibold text-rose-700 mb-2">Window: 4:00 PM – 7:30 PM Today</div>
          <p className="text-xs leading-relaxed text-rose-900/90">
            Squalls with wind gusts up to 55 km/h, intense localized rainfall. Seek shelter indoors immediately. Do not park vehicles under tall trees or near electric distribution poles.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-slate-900">
          <h2 className="font-bold text-base text-slate-900 mb-2 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-sky-600" />
            Toll-Free Emergency Lifelines
          </h2>
          <div className="text-xs space-y-1.5 text-slate-700">
            <div>• National Disaster Response Force (NDRF): <b>1078</b></div>
            <div>• Unified Emergency Services (Police / Fire / EMS): <b>112</b></div>
            <div>• State Disaster Management Control Room: <b>1070</b></div>
            <div>• Central Electricity Power Outage Helpline: <b>1912</b></div>
          </div>
        </div>
      </div>

      {/* Offline Survival Checklist */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-base font-bold text-slate-900">🎒 Guaranteed Offline Survival Checklist</h2>
        <div className="space-y-2 text-xs text-slate-700">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <CheckSquare className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Keep clean drinking water stored in covered containers (min 3 litres per person)</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <CheckSquare className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Charge mobile phones, disable non-critical background sync, and keep power banks ready</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <CheckSquare className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Unplug heavy appliances (refrigerators, ACs) to avoid power surge damage upon restoration</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200">
            <CheckSquare className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Keep battery-operated emergency radio tuned to All India Radio local frequencies</span>
          </div>
        </div>
      </div>
    </div>
  );
};
